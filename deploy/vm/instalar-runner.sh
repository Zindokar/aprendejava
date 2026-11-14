#!/bin/bash
# Aprende Java: instala el runner dentro de la VM (Debian 13). Se ejecuta como root.
# Espera en /opt/aj:  runner/ (código), runner.env (configuración con RUNNER_TOKEN).
# Durante la instalación la VM sale a Internet solo por el proxy del host (lista blanca).
# Idempotente: se puede relanzar.
set -euo pipefail

PROXY=http://10.10.10.1:3128
export http_proxy=$PROXY https_proxy=$PROXY DEBIAN_FRONTEND=noninteractive

echo "== paquetes"
apt-get update -q
apt-get install -y -q --no-install-recommends docker.io docker-cli nodejs nftables ca-certificates curl gnupg

echo "== gVisor (repositorio apt oficial)"
curl -fsSL https://gvisor.dev/archive.key | gpg --dearmor --yes -o /usr/share/keyrings/gvisor-archive-keyring.gpg
echo "deb [arch=amd64 signed-by=/usr/share/keyrings/gvisor-archive-keyring.gpg] https://storage.googleapis.com/gvisor/releases release main" \
  > /etc/apt/sources.list.d/gvisor.list
apt-get update -q
apt-get install -y -q runsc
runsc install   # registra el runtime "runsc" en /etc/docker/daemon.json

echo "== Docker: descargas por el proxy (solo durante la instalación)"
mkdir -p /etc/systemd/system/docker.service.d
printf '[Service]\nEnvironment="HTTP_PROXY=%s" "HTTPS_PROXY=%s"\n' "$PROXY" "$PROXY" > /etc/systemd/system/docker.service.d/proxy.conf
systemctl daemon-reload
systemctl enable -q docker
systemctl reset-failed docker 2>/dev/null || true; systemctl restart docker

echo "== imagen del sandbox"
docker build -q -t aprendejava-sandbox:21 /opt/aj/runner/sandbox
# Con el proxy ya no hace falta: Docker deja de conocerlo.
rm -f /etc/systemd/system/docker.service.d/proxy.conf
systemctl daemon-reload
systemctl reset-failed docker 2>/dev/null || true; systemctl restart docker

echo "== usuario y servicio del runner"
id ajrunner >/dev/null 2>&1 || useradd --system --create-home --shell /usr/sbin/nologin --groups docker ajrunner
chown -R root:root /opt/aj /opt/aj/runner
chmod -R u=rwX,go=rX /opt/aj/runner
chown root:ajrunner /opt/aj/runner.env
chmod 640 /opt/aj/runner.env
cat > /etc/systemd/system/aj-runner.service <<'EOF'
[Unit]
Description=Aprende Java: runner (ejecución aislada de Java)
After=docker.service
Requires=docker.service

[Service]
User=ajrunner
Group=ajrunner
WorkingDirectory=/opt/aj/runner
EnvironmentFile=/opt/aj/runner.env
ExecStart=/usr/bin/node /opt/aj/runner/src/index.mjs
Restart=always
RestartSec=2
NoNewPrivileges=true
ProtectSystem=strict
ProtectHome=true
PrivateTmp=false
ReadWritePaths=/tmp

[Install]
WantedBy=multi-user.target
EOF

echo "== cortafuegos: solo el host puede entrar (runner 4100 y SSH)"
cat > /etc/nftables.conf <<'EOF'
#!/usr/sbin/nft -f
# Tabla propia: no se toca la de Docker.
table inet aj
delete table inet aj
table inet aj {
  chain input {
    type filter hook input priority filter; policy drop;
    iif "lo" accept
    ct state established,related accept
    ip saddr 10.10.10.1 tcp dport { 22, 4100 } accept
    ip saddr 10.10.10.1 icmp type echo-request accept
  }
}
EOF
systemctl enable -q nftables
systemctl restart nftables

systemctl daemon-reload
systemctl enable -q aj-runner
systemctl restart aj-runner
sleep 2
systemctl --no-pager --lines=5 status aj-runner
echo "== versiones"
docker --version; runsc --version | head -1; node --version
docker info --format 'runtimes: {{range $k, $v := .Runtimes}}{{$k}} {{end}}'
echo "INSTALACION-OK"
