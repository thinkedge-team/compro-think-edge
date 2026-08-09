import Link from "next/link";

export default function NotFound() { return <main className="not-found"><p className="eyebrow">Thinkedge / 404</p><h1>This page moved<br /><em>somewhere else.</em></h1><p>The page you&apos;re looking for is not part of this profile.</p><Link className="button button-orange" href="/">Back to Thinkedge <span className="arrow">↗</span></Link></main>; }
