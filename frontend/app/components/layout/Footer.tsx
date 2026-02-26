"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-100 mt-16">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-sm text-gray-600">
          <div>
            <h3 className="font-semibold text-gray-800 mb-3">
              Compras online
            </h3>
            <p>
              Desafio compras online.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-gray-800 mb-3">
              Navegação
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="hover:text-blue-600 transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/pedidos" className="hover:text-blue-600 transition">
                  Pedidos
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-800 mb-3">
              Atendimento
            </h4>
            <ul className="space-y-2">
              <li>Contato</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t text-center text-xs text-gray-500">
          © {new Date().getFullYear()} Compras online.
        </div>
      </div>
    </footer>
  )
}