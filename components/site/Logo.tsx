// Loggan i header och footer. Två storlekar så att den är skarp på alla skärmar;
// CSS (.brand-logo) styr visningsstorleken: 56px, 48px på mobil.
export default function Logo() {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className="brand-logo"
      src="/img/logo-96.png"
      srcSet="/img/logo-96.png 96w, /img/logo-192.png 192w"
      sizes="(max-width: 640px) 48px, 56px"
      width={56}
      height={56}
      alt="Boppar & ting"
    />
  );
}
