import type { Schema, Struct } from '@strapi/strapi';

export interface WineElaboracion extends Struct.ComponentSchema {
  collectionName: 'components_wine_elaboracions';
  info: {
    displayName: 'Elaboraci\u00F3n';
    icon: 'brush';
  };
  attributes: {
    agingDescription: Schema.Attribute.Blocks;
    barrelEmptyingDate: Schema.Attribute.Date;
    barrelEmptyingDayType: Schema.Attribute.Enumeration<
      ['D\u00EDa Flor', 'D\u00EDa Fruta', 'D\u00EDa Ra\u00EDz', 'D\u00EDa Hoja']
    >;
    barrelFillingDate: Schema.Attribute.Date;
    barrelFillingDayType: Schema.Attribute.Enumeration<
      ['D\u00EDa Flor', 'D\u00EDa Fruta', 'D\u00EDa Ra\u00EDz', 'D\u00EDa Hoja']
    >;
    bottleDescription: Schema.Attribute.Text;
    bottlesProduced: Schema.Attribute.Integer;
    bottlingDate: Schema.Attribute.Date;
    bottlingDayType: Schema.Attribute.Enumeration<
      ['D\u00EDa Flor', 'D\u00EDa Fruta', 'D\u00EDa Ra\u00EDz', 'D\u00EDa Hoja']
    >;
    harvestDate: Schema.Attribute.Date;
    harvestDayType: Schema.Attribute.Enumeration<
      ['D\u00EDa Flor', 'D\u00EDa Fruta', 'D\u00EDa Ra\u00EDz', 'D\u00EDa Hoja']
    >;
    harvestMethod: Schema.Attribute.String;
    sealing: Schema.Attribute.Text;
    vinification: Schema.Attribute.Blocks;
  };
}

export interface WineNotasDeCata extends Struct.ComponentSchema {
  collectionName: 'components_wine_notas_de_catas';
  info: {
    displayName: 'Notas de cata';
    icon: 'quote';
  };
  attributes: {
    agingPotential: Schema.Attribute.String;
    aroma: Schema.Attribute.Text;
    pairing: Schema.Attribute.Text;
    palate: Schema.Attribute.Text;
    servingTemperature: Schema.Attribute.String;
    visual: Schema.Attribute.Text;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'wine.elaboracion': WineElaboracion;
      'wine.notas-de-cata': WineNotasDeCata;
    }
  }
}
