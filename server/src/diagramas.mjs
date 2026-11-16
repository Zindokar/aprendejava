// Diagramas de las lecciones: bloques ```plantuml que se dibujan como SVG.
// scripts/dibujar-diagramas.mjs genera content/diagramas/<hash>.svg (se suben al repositorio);
// el servidor solo los sirve: en producción no se ejecuta PlantUML.
import crypto from 'node:crypto';

// Si cambias el tema, sube la versión: cambia el hash de todos los diagramas y se redibujan.
export const THEME_VERSION = 3;

// Colores de la web (web/src/styles.css). Fondo transparente: el panel lo pone la página.
export const THEME = `!pragma layout smetana
skinparam backgroundColor transparent
skinparam shadowing false
skinparam roundCorner 8
skinparam nodesep 110
skinparam ranksep 70
skinparam padding 2
hide empty members
skinparam defaultFontName sans-serif
skinparam defaultFontSize 13
skinparam defaultFontColor #e9edf5
skinparam ArrowColor #73a1fb
skinparam ArrowFontColor #c3cbe0
skinparam ArrowThickness 1.2
skinparam BorderColor #5b6b8f
skinparam classBackgroundColor #1a2130
skinparam classBorderColor #5b6b8f
skinparam classHeaderBackgroundColor #232c44
skinparam classAttributeIconSize 0
skinparam classFontStyle bold
skinparam stereotypeFontColor #9ba7be
skinparam circledCharacterFontColor #160502
skinparam stereotypeCBackgroundColor #f4512c
skinparam stereotypeIBackgroundColor #73a1fb
skinparam stereotypeEBackgroundColor #f5c04a
skinparam stereotypeABackgroundColor #b9a6ff
skinparam objectBackgroundColor #1a2130
skinparam objectBorderColor #5b6b8f
skinparam packageBackgroundColor transparent
skinparam packageBorderColor #34415c
skinparam rectangleBackgroundColor #1a2130
skinparam rectangleBorderColor #5b6b8f
skinparam componentBackgroundColor #1a2130
skinparam componentBorderColor #5b6b8f
skinparam nodeBackgroundColor #1a2130
skinparam nodeBorderColor #5b6b8f
skinparam databaseBackgroundColor #1a2130
skinparam databaseBorderColor #5b6b8f
skinparam noteBackgroundColor #2a2416
skinparam noteBorderColor #f5c04a
skinparam noteFontColor #f3e6c4
skinparam actorBackgroundColor #1a2130
skinparam actorBorderColor #e9edf5
skinparam usecaseBackgroundColor #1a2130
skinparam usecaseBorderColor #73a1fb
skinparam participantBackgroundColor #1a2130
skinparam participantBorderColor #5b6b8f
skinparam sequenceLifeLineBorderColor #65718b
skinparam sequenceLifeLineBackgroundColor #232c44
skinparam sequenceGroupBackgroundColor #232c44
skinparam sequenceGroupBorderColor #5b6b8f
skinparam sequenceGroupHeaderFontColor #e9edf5
skinparam sequenceDividerBackgroundColor #232c44
skinparam sequenceReferenceBackgroundColor #1a2130
skinparam boxBackgroundColor transparent
skinparam activityBackgroundColor #1a2130
skinparam activityBorderColor #5b6b8f
skinparam activityStartColor #e9edf5
skinparam activityEndColor #e9edf5
skinparam activityBarColor #e9edf5
skinparam activityDiamondBackgroundColor #232c44
skinparam activityDiamondBorderColor #73a1fb
skinparam partitionBackgroundColor transparent
skinparam partitionBorderColor #34415c
skinparam swimlaneBorderColor #34415c
skinparam swimlaneTitleFontColor #e9edf5
skinparam stateBackgroundColor #1a2130
skinparam stateBorderColor #5b6b8f
skinparam stateStartColor #e9edf5
skinparam stateEndColor #e9edf5
skinparam stateAttributeFontColor #c3cbe0
skinparam legendBackgroundColor #1a2130
skinparam legendBorderColor #34415c
skinparam hyperlinkColor #8fb4ff
<style>
activityDiagram {
  activity {
    BackgroundColor #1a2130
    LineColor #5b6b8f
    FontColor #e9edf5
  }
  diamond {
    BackgroundColor #232c44
    LineColor #73a1fb
    FontColor #e9edf5
  }
  circle {
    BackgroundColor #e9edf5
    LineColor #e9edf5
  }
  arrow {
    LineColor #73a1fb
    FontColor #c3cbe0
  }
  swimlane {
    LineColor #34415c
    FontColor #e9edf5
  }
}
</style>`;

/** Texto del diagrama tal como se escribe en la lección (sin @startuml/@enduml). */
export function normalizeDiagram(src) {
  return src
    .replace(/\r\n/g, '\n')
    .replace(/^\s*@startuml[^\n]*\n/, '')
    .replace(/\n\s*@enduml\s*$/, '')
    .trim();
}

export function diagramHash(src) {
  return crypto.createHash('sha256').update(`aprendejava-diagrama-v${THEME_VERSION}\n${normalizeDiagram(src)}`).digest('hex').slice(0, 20);
}

/** Fichero .puml completo que se le pasa a PlantUML. */
export function diagramSource(src) {
  return `@startuml\n${THEME}\n${normalizeDiagram(src)}\n@enduml\n`;
}

// ```plantuml ... ``` en el texto de una lección. «```plantuml codigo» muestra además el texto abierto.
export const PLANTUML_BLOCK = /```plantuml([^\n]*)\n([\s\S]*?)\n```/g;

/**
 * Marca cada bloque con el hash de su dibujo (```plantuml-<hash>) si el SVG existe,
 * para que la web lo muestre como imagen. Si no existe, el bloque se ve como código.
 */
export function tagDiagrams(body, exists) {
  return body.replace(/\r\n/g, '\n').replace(PLANTUML_BLOCK, (all, info, src) => {
    const hash = diagramHash(src);
    const open = /codigo/.test(info) ? '-codigo' : '';
    return exists(hash) ? `\`\`\`plantuml-${hash}${open}\n${src}\n\`\`\`` : `\`\`\`plantuml\n${src}\n\`\`\``;
  });
}
