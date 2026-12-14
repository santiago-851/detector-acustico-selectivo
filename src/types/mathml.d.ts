import type { DetailedHTMLProps, HTMLAttributes } from 'react'

/** React aún no declara estos elementos MathML nativos; se tipan sin usar any. */
type MathMLProps = DetailedHTMLProps<HTMLAttributes<MathMLElement>, MathMLElement> & {
  display?: 'block' | 'inline'
  mathvariant?: 'normal'
  stretchy?: 'true' | 'false'
}

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      math: MathMLProps
      mrow: MathMLProps
      mo: MathMLProps
      mi: MathMLProps
      mn: MathMLProps
      msub: MathMLProps
      msup: MathMLProps
      mfrac: MathMLProps
      msqrt: MathMLProps
    }
  }
}
