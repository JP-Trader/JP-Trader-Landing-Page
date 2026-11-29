// Royal "R3" logo: JP monogram with a gold crown in a diamond frame, plus the JPTRADER wordmark.
// The artwork is fully outlined SVG in /public, so it looks the same everywhere without loading a font.
export default function Logo() {
  return (
    <a href="#top" className="logo" aria-label="JPTrader home">
      <img className="logo__img" src="/logo-header-dark.svg" alt="JPTrader" width={168} height={46} />
    </a>
  );
}
