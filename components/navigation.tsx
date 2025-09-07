"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X, ShoppingCart, User, Phone } from "lucide-react"
import { useCart } from "@/hooks/use-cart"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const { items } = useCart()

  const cartItemsCount = items?.reduce((sum, item) => sum + item.quantity, 0) || 0

  return (
    <nav
      style={{
        background: "linear-gradient(90deg, #c2410c 0%, #dc2626 50%, #9a3412 100%)",
        backgroundColor: "#c2410c",
        color: "#ffffff",
        boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
        position: "sticky",
        top: 0,
        zIndex: 50,
        minHeight: "64px",
      }}
    >
      <div
        style={{
          maxWidth: "80rem",
          margin: "0 auto",
          padding: "0 1rem",
          color: "#ffffff",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            height: "4rem",
            color: "#ffffff",
          }}
        >
          {/* Logo */}
          <Link
            href="/"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              color: "#ffffff",
              textDecoration: "none",
            }}
          >
            <div
              style={{
                fontSize: "1.5rem",
                fontWeight: "bold",
                color: "#ffffff",
              }}
            >
              🔥
            </div>
            <span
              style={{
                fontSize: "1.25rem",
                fontWeight: "bold",
                color: "#ffffff",
              }}
            >
              مشاوينا
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "2rem",
              color: "#ffffff",
            }}
            className="hidden md:flex"
          >
            <Link
              href="/"
              style={{
                fontWeight: "500",
                color: "#ffffff",
                textDecoration: "none",
                transition: "opacity 0.2s",
              }}
            >
              الرئيسية
            </Link>
            <Link
              href="/menu"
              style={{
                fontWeight: "500",
                color: "#ffffff",
                textDecoration: "none",
                transition: "opacity 0.2s",
              }}
            >
              المنيو
            </Link>
            <Link
              href="/reservations"
              style={{
                fontWeight: "500",
                color: "#ffffff",
                textDecoration: "none",
                transition: "opacity 0.2s",
              }}
            >
              حجز طاولة
            </Link>
            <Link
              href="/track-order"
              style={{
                fontWeight: "500",
                color: "#ffffff",
                textDecoration: "none",
                transition: "opacity 0.2s",
              }}
            >
              تتبع الطلب
            </Link>
            <Link
              href="/about"
              style={{
                fontWeight: "500",
                color: "#ffffff",
                textDecoration: "none",
                transition: "opacity 0.2s",
              }}
            >
              من نحن
            </Link>
            <Link
              href="/contact"
              style={{
                fontWeight: "500",
                color: "#ffffff",
                textDecoration: "none",
                transition: "opacity 0.2s",
              }}
            >
              اتصل بنا
            </Link>
          </div>

          {/* Cart and Auth */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "1rem",
              color: "#ffffff",
            }}
            className="hidden md:flex"
          >
            <Link href="/cart" style={{ position: "relative" }}>
              <button
                style={{
                  background: "transparent",
                  border: "1px solid rgba(255, 255, 255, 0.2)",
                  color: "#ffffff",
                  padding: "0.5rem",
                  borderRadius: "0.375rem",
                  cursor: "pointer",
                  transition: "background-color 0.2s",
                }}
              >
                <ShoppingCart size={20} color="#ffffff" />
                {cartItemsCount > 0 && (
                  <span
                    style={{
                      position: "absolute",
                      top: "-0.5rem",
                      right: "-0.5rem",
                      backgroundColor: "#facc15",
                      color: "#000000",
                      fontSize: "0.75rem",
                      borderRadius: "9999px",
                      height: "1.25rem",
                      width: "1.25rem",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: "bold",
                    }}
                  >
                    {cartItemsCount}
                  </span>
                )}
              </button>
            </Link>
            <Link
              href="/auth/signup"
              style={{
                background: "transparent",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                color: "#ffffff",
                padding: "0.5rem 1rem",
                borderRadius: "0.375rem",
                cursor: "pointer",
                transition: "background-color 0.2s",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                textDecoration: "none",
              }}
            >
              <User size={20} color="#ffffff" />
              <span style={{ color: "#ffffff" }}>إنشاء حساب</span>
            </Link>
            <Link
              href="/auth/login"
              style={{
                background: "transparent",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                color: "#ffffff",
                padding: "0.5rem 1rem",
                borderRadius: "0.375rem",
                cursor: "pointer",
                transition: "background-color 0.2s",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                textDecoration: "none",
              }}
            >
              <User size={20} color="#ffffff" />
              <span style={{ color: "#ffffff" }}>تسجيل الدخول</span>
            </Link>
            <a
              href="tel:+201122093323"
              style={{
                background: "transparent",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                color: "#ffffff",
                padding: "0.5rem 1rem",
                borderRadius: "0.375rem",
                cursor: "pointer",
                transition: "background-color 0.2s",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                textDecoration: "none",
              }}
            >
              <Phone size={20} color="#ffffff" />
              <span style={{ color: "#ffffff" }}>اتصل الآن</span>
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              style={{
                background: "transparent",
                border: "none",
                color: "#ffffff",
                padding: "0.5rem",
                cursor: "pointer",
              }}
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={24} color="#ffffff" /> : <Menu size={24} color="#ffffff" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden">
            <div
              style={{
                backgroundColor: "rgba(194, 65, 12, 0.95)",
                color: "#ffffff",
                padding: "0.5rem 0.5rem 0.75rem",
              }}
            >
              <Link
                href="/"
                style={{
                  display: "block",
                  padding: "0.5rem 0.75rem",
                  borderRadius: "0.375rem",
                  fontWeight: "500",
                  color: "#ffffff",
                  textDecoration: "none",
                  transition: "background-color 0.2s",
                }}
              >
                الرئيسية
              </Link>
              <Link
                href="/menu"
                style={{
                  display: "block",
                  padding: "0.5rem 0.75rem",
                  borderRadius: "0.375rem",
                  fontWeight: "500",
                  color: "#ffffff",
                  textDecoration: "none",
                  transition: "background-color 0.2s",
                }}
              >
                المنيو
              </Link>
              <Link
                href="/reservations"
                style={{
                  display: "block",
                  padding: "0.5rem 0.75rem",
                  borderRadius: "0.375rem",
                  fontWeight: "500",
                  color: "#ffffff",
                  textDecoration: "none",
                  transition: "background-color 0.2s",
                }}
              >
                حجز طاولة
              </Link>
              <Link
                href="/track-order"
                style={{
                  display: "block",
                  padding: "0.5rem 0.75rem",
                  borderRadius: "0.375rem",
                  fontWeight: "500",
                  color: "#ffffff",
                  textDecoration: "none",
                  transition: "background-color 0.2s",
                }}
              >
                تتبع الطلب
              </Link>
              <Link
                href="/about"
                style={{
                  display: "block",
                  padding: "0.5rem 0.75rem",
                  borderRadius: "0.375rem",
                  fontWeight: "500",
                  color: "#ffffff",
                  textDecoration: "none",
                  transition: "background-color 0.2s",
                }}
              >
                من نحن
              </Link>
              <Link
                href="/contact"
                style={{
                  display: "block",
                  padding: "0.5rem 0.75rem",
                  borderRadius: "0.375rem",
                  fontWeight: "500",
                  color: "#ffffff",
                  textDecoration: "none",
                  transition: "background-color 0.2s",
                }}
              >
                اتصل بنا
              </Link>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  padding: "0.5rem 0.75rem",
                }}
              >
                <Link href="/cart" style={{ position: "relative" }}>
                  <button
                    style={{
                      background: "transparent",
                      border: "1px solid rgba(255, 255, 255, 0.2)",
                      color: "#ffffff",
                      padding: "0.5rem",
                      borderRadius: "0.375rem",
                      cursor: "pointer",
                    }}
                  >
                    <ShoppingCart size={20} color="#ffffff" />
                    {cartItemsCount > 0 && (
                      <span
                        style={{
                          position: "absolute",
                          top: "-0.5rem",
                          right: "-0.5rem",
                          backgroundColor: "#facc15",
                          color: "#000000",
                          fontSize: "0.75rem",
                          borderRadius: "9999px",
                          height: "1.25rem",
                          width: "1.25rem",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontWeight: "bold",
                        }}
                      >
                        {cartItemsCount}
                      </span>
                    )}
                  </button>
                </Link>
                <Link
                  href="/auth/signup"
                  style={{
                    background: "transparent",
                    border: "1px solid rgba(255, 255, 255, 0.2)",
                    color: "#ffffff",
                    padding: "0.5rem 1rem",
                    borderRadius: "0.375rem",
                    textDecoration: "none",
                  }}
                >
                  <span style={{ color: "#ffffff" }}>إنشاء حساب</span>
                </Link>
                <Link
                  href="/auth/login"
                  style={{
                    background: "transparent",
                    border: "1px solid rgba(255, 255, 255, 0.2)",
                    color: "#ffffff",
                    padding: "0.5rem 1rem",
                    borderRadius: "0.375rem",
                    textDecoration: "none",
                  }}
                >
                  <span style={{ color: "#ffffff" }}>تسجيل الدخول</span>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
