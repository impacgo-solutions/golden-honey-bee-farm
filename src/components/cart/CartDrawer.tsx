import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import * as Dialog from '@radix-ui/react-dialog'
import { AnimatePresence, motion } from 'motion/react'
import { cartCount, cartSubtotal, shippingFor, useCart, useUI } from '@/store'
import { formatPrice } from '@/lib/format'
import { getLenis } from '@/lib/scroll'
import { copy } from '@/content/copy'
import { Icon } from '@/components/illustrations/Icons'
import { Jar } from '@/components/illustrations/Jar'
import { HoneyLink } from '@/components/ui/Buttons'
import { CartLineRow, ShippingProgress, Upsell, WhatsAppOrder } from './CartParts'

export function CartDrawer() {
  const { cartOpen, setCart } = useUI()
  const lines = useCart((s) => s.lines)
  const sub = cartSubtotal(lines)
  const ship = shippingFor(sub)

  useEffect(() => {
    if (cartOpen) getLenis()?.stop()
    else getLenis()?.start()
  }, [cartOpen])

  return (
    <Dialog.Root open={cartOpen} onOpenChange={setCart}>
      <AnimatePresence>
        {cartOpen && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <motion.div className="fixed inset-0 z-[80] bg-ink/35 backdrop-blur-[2px]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }} />
            </Dialog.Overlay>
            <Dialog.Content asChild forceMount>
              <motion.aside
                className="fixed inset-y-0 right-0 z-[81] flex w-full max-w-[480px] flex-col bg-ivory shadow-lift"
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ duration: 0.7, ease: [0.22, 0.9, 0.25, 1] }}
              >
                <div className="flex items-center justify-between border-b border-hairline px-6 py-5">
                  <Dialog.Title className="display text-3xl">
                    Your basket <span className="tabular align-super text-base text-amber">{cartCount(lines)}</span>
                  </Dialog.Title>
                  <Dialog.Close className="grid h-11 w-11 place-items-center rounded-full hover:bg-oat" aria-label="Close basket">
                    <Icon name="close" />
                  </Dialog.Close>
                </div>
                <Dialog.Description className="sr-only">Items in your basket, shipping progress and checkout.</Dialog.Description>

                {lines.length === 0 ? (
                  <div className="flex flex-1 flex-col items-center justify-center gap-6 px-8 text-center">
                    <Jar tint="#F4ECDC" level={0.04} className="h-40 w-32" />
                    <p className="display text-2xl">{copy.empty.cart}</p>
                    <HoneyLink to="/shop" onClick={() => setCart(false)} icon>
                      Browse honeys
                    </HoneyLink>
                  </div>
                ) : (
                  <>
                    <div className="px-6 pt-5">
                      <ShippingProgress subtotal={sub} />
                    </div>
                    <div className="flex-1 overflow-y-auto overscroll-contain px-6" data-lenis-prevent>
                      <ul className="divide-y divide-hairline">
                        {lines.map((l) => (
                          <CartLineRow key={l.key} line={l} />
                        ))}
                      </ul>
                      <div className="py-6">
                        <Upsell exclude={lines.map((l) => l.slug)} />
                      </div>
                    </div>
                    <div className="space-y-3 border-t border-hairline bg-oat/50 px-6 py-5">
                      <div className="flex justify-between text-sm text-ink-soft">
                        <span>Shipping</span>
                        <span className="price">{ship ? formatPrice(ship) : 'Free'}</span>
                      </div>
                      <div className="flex items-baseline justify-between">
                        <span className="label">Subtotal</span>
                        <span className="price font-medium tracking-tight text-3xl">{formatPrice(sub + ship)}</span>
                      </div>
                      <HoneyLink to="/checkout" onClick={() => setCart(false)} className="w-full" icon>
                        Checkout
                      </HoneyLink>
                      <WhatsAppOrder lines={lines} className="w-full" />
                      <Link to="/cart" onClick={() => setCart(false)} className="label block py-2 text-center text-ink-soft hover:text-ink">
                        View full basket
                      </Link>
                    </div>
                  </>
                )}
              </motion.aside>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  )
}
