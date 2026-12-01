import SocialLinks from "@/components/SocialLinks";

/**
 * Pass `withSocial` only on pages that don't already show the contact icons
 * (the home page has them on the profile card).
 */
export default function Footer({ withSocial = false }: { withSocial?: boolean }) {
  return (
    <footer className="pt-[52px] pb-10 text-center">
      {withSocial && (
        <div className="mb-2">
          <SocialLinks size={18} />
        </div>
      )}
      <p className="text-text-muted text-xs">© 2026 • Harsh Makwana</p>
    </footer>
  );
}
