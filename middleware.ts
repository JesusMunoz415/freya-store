import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // 1. Detectar si el usuario intenta entrar a /admin
  if (request.nextUrl.pathname.startsWith('/admin')) {
    
    // 2. Pedir credenciales (Basic Auth)
    const basicAuth = request.headers.get('authorization');

    if (basicAuth) {
      // Decodificar usuario:contraseña
      const authValue = basicAuth.split(' ')[1];
      const [user, pwd] = atob(authValue).split(':');

      // 3. VALIDAR CREDENCIALES (Cambia esto por lo que quieras)
      // Usuario: admin
      // Contraseña: 123
      if (user === 'admin' && pwd === '123') {
        return NextResponse.next();
      }
    }

    // 4. Si no tiene credenciales, rechazar y pedir login
    return new NextResponse('Autenticación Requerida', {
      status: 401,
      headers: {
        'WWW-Authenticate': 'Basic realm="Área Segura"',
      },
    });
  }

  // Si no es /admin, dejar pasar
  return NextResponse.next();
}

// Configuración: Solo proteger la ruta /admin
export const config = {
  matcher: '/admin/:path*',
};