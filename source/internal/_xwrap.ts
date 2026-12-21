type StepFn<Acc, X> = (acc: Acc, x: X) => Acc;

interface XWrapInstance<Acc, X> {
  f: StepFn<Acc, X>;
}

interface XWrapConstructor {
  new <Acc, X>(fn: StepFn<Acc, X>): XWrapInstance<Acc, X>;
  prototype: Record<string, unknown>;
}

function XWrap<Acc, X>(this: XWrapInstance<Acc, X>, fn: StepFn<Acc, X>): void {
  this.f = fn;
}
(XWrap as unknown as XWrapConstructor).prototype['@@transducer/init'] = function(): never {
  throw new Error('init not implemented on XWrap');
};
(XWrap as unknown as XWrapConstructor).prototype['@@transducer/result'] = function<Acc>(acc: Acc): Acc { return acc; };
(XWrap as unknown as XWrapConstructor).prototype['@@transducer/step'] = function<Acc, X>(this: XWrapInstance<Acc, X>, acc: Acc, x: X): Acc {
  return this.f(acc, x);
};

export default function _xwrap<Acc, X>(fn: StepFn<Acc, X>): XWrapInstance<Acc, X> {
  return new (XWrap as unknown as XWrapConstructor)(fn);
}
