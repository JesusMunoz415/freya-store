export const Footer = () => {
  return (
    <footer className="bg-white border-t border-pink-100 py-8 mt-auto">
      <div className="container mx-auto px-4 text-center">
        <p className="text-gray-500 text-sm">
          © {new Date().getFullYear()} Dulcería Freya. Todos los derechos reservados.
        </p>
        <div className="mt-2 flex justify-center gap-4 text-xs text-pink-400">
          <span>Aviso de Privacidad</span>
          <span>Términos y Condiciones</span>
        </div>
      </div>
    </footer>
  );
};