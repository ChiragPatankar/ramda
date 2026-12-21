interface Transformer {
  '@@transducer/init'(): unknown;
  '@@transducer/result'(result: unknown): unknown;
}

export default {
  init: function(this: { xf: Transformer }): unknown {
    return this.xf['@@transducer/init']();
  },
  result: function(this: { xf: Transformer }, result: unknown): unknown {
    return this.xf['@@transducer/result'](result);
  }
};
