// components/Footer.tsx

export default function Footer() {
  return (
    <footer className="bg-white mt-12 py-4 border-t">
      <p className="text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Crafted By Nibedita Mahapatra
      </p>
    </footer>
  );
}