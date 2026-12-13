export function SiteFooter({ phone, email, city }: { phone: string; email: string; city: string }) {
  const tel = phone.replace(/[^\d+]/g, "");
  return (
    <footer className="flex flex-wrap items-center gap-x-7 gap-y-4 border-t border-line py-7 text-soft">
      {tel ? (
        <a className="no-underline" href={`tel:${tel}`}>
          {phone}
        </a>
      ) : null}
      {email ? <span>{email}</span> : null}
      {city ? <span>{city}</span> : null}
      <a className="no-underline" href="/exams">Exams</a>
      <a className="no-underline" href="/facilities">Facilities</a>
      <a className="no-underline" href="/gallery">Gallery</a>
      <a className="no-underline" href="/videos">Videos</a>
    </footer>
  );
}
