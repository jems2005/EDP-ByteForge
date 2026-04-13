/* =============================================
                   PRODUCT DATA — Real Unsplash images
                   (Unsplash Source API — free, no key needed)
                ============================================= */
                const PRODUCTS = [{
                    id: 1,
                    name: 'ASUS ROG Strix SCAR 18',
                    brand: 'ASUS ROG',
                    category: 'gaming',
                    price: 189995,
                    orig: 209995,
                    badge: 'BESTSELLER',
                    badgeStyle: 'best',
                    specs: ['RTX 4090', 'Core i9-13980HX', '32GB DDR5', '2TB NVMe'],
                    img: 'https://images.unsplash.com/photo-1593640408182-31c228e4f3a7?w=600&q=80',
                    alt: 'ROG gaming laptop with RGB lighting'
                }, {
                    id: 2,
                    name: 'Apple MacBook Pro 16" M3 Max',
                    brand: 'Apple',
                    category: 'pro',
                    price: 249995,
                    orig: null,
                    badge: null,
                    badgeStyle: '',
                    specs: ['M3 Max Chip', '128GB RAM', '4TB SSD', '16.2" XDR'],
                    img: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80',
                    alt: 'MacBook Pro silver on white desk'
                }, {
                    id: 3,
                    name: 'Lenovo ThinkPad X1 Carbon Gen 12',
                    brand: 'Lenovo',
                    category: 'pro',
                    price: 99995,
                    orig: 119995,
                    badge: 'SALE',
                    badgeStyle: '',
                    specs: ['Core Ultra 7', '32GB LPDDR5', '1TB SSD', '14" IPS'],
                    img: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600&q=80',
                    alt: 'Lenovo ThinkPad slim laptop open'
                }, {
                    id: 4,
                    name: 'Acer Predator Helios Neo 16',
                    brand: 'Acer',
                    category: 'gaming',
                    price: 79995,
                    orig: 89995,
                    badge: null,
                    badgeStyle: '',
                    specs: ['RTX 4070', 'Core i7-13700HX', '16GB DDR5', '165Hz QHD'],
                    img: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600&q=80',
                    alt: 'Gaming laptop glowing in dark'
                }, {
                    id: 5,
                    name: 'ASUS Vivobook 15 OLED',
                    brand: 'ASUS',
                    category: 'budget',
                    price: 34995,
                    orig: 39995,
                    badge: 'HOT',
                    badgeStyle: 'hot',
                    specs: ['Ryzen 7 7730U', '16GB RAM', '512GB SSD', 'OLED 15.6"'],
                    img: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&q=80',
                    alt: 'Laptop with vibrant display on desk'
                }, {
                    id: 6,
                    name: 'Acer Swift Go 14 AI',
                    brand: 'Acer',
                    category: 'budget',
                    price: 45995,
                    orig: null,
                    badge: 'NEW',
                    badgeStyle: 'new',
                    specs: ['Core Ultra 5', '16GB LPDDR5X', '512GB SSD', 'WQXGA OLED'],
                    img: 'https://images.unsplash.com/photo-1484788984921-03950022c9ef?w=600&q=80',
                    alt: 'Slim laptop on minimalist workspace'
                }, {
                    id: 7,
                    name: 'Dell XPS 15 (2024)',
                    brand: 'Dell',
                    category: 'pro',
                    price: 139995,
                    orig: 149995,
                    badge: null,
                    badgeStyle: '',
                    specs: ['Core i7-13700H', 'RTX 4060', '16GB DDR5', '3.5K OLED'],
                    img: 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=600&q=80',
                    alt: 'Dell laptop side profile on table'
                }, {
                    id: 8,
                    name: 'MSI Titan GT77 HX',
                    brand: 'MSI',
                    category: 'gaming',
                    price: 249995,
                    orig: 279995,
                    badge: 'SALE',
                    badgeStyle: '',
                    specs: ['RTX 4090', 'Core i9-13980HX', '64GB DDR5', '4K Mini LED'],
                    img: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=600&q=80',
                    alt: 'Powerful gaming laptop open on desk'
                }, {
                    id: 9,
                    name: 'HP Pavilion Plus 14',
                    brand: 'HP',
                    category: 'budget',
                    price: 39995,
                    orig: 44995,
                    badge: null,
                    badgeStyle: '',
                    specs: ['Core i5-13500H', 'Intel Iris Xe', '8GB RAM', '512GB SSD'],
                    img: 'https://images.unsplash.com/photo-1542744094-3a31f272c490?w=600&q=80',
                    alt: 'HP laptop on bright modern desk'
                }]

                /* =============================================
   PAGE LOAD EVENT — runs when DOM is ready
============================================= */
                window.addEventListener('DOMContentLoaded', () => {
                    renderProducts('all') // render product grid
                    initParallax() // set up video parallax
                    initScrollReveal() // set up scroll animations
                    updateWinSize() // initialize resize display
                    updateCartUI() // initialize cart
                    showToast('👋 Welcome to ByteForge!', 'info')
                    console.log(
                        '[PAGE LOAD] ByteForge initialized at',
                        new Date().toLocaleTimeString()
                    )
                })

                /* =============================================
   RENDER PRODUCTS
============================================= */
                function renderProducts(filter) {
                    const grid = document.getElementById('products-grid')
                    const list =
                        filter === 'all' ?
                        PRODUCTS :
                        PRODUCTS.filter(p => p.category === filter)
                    grid.innerHTML = ''

                    list.forEach((p, i) => {
                                const card = document.createElement('div')
                                card.className = 'product-card reveal'
                                card.setAttribute('role', 'listitem')
                                card.style.transitionDelay = `${i * 0.065}s`

                                card.innerHTML = `
      <div class="product-img-wrap">
        ${
          p.badge
            ? `<div class="product-badge ${p.badgeStyle}">${p.badge}</div>`
            : ''
        }
        <img
          src="${p.img}"
          alt="${p.alt}"
          loading="lazy"
          class="img-skeleton"
          onload="this.classList.remove('img-skeleton')"
          onerror="this.src='https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80'; this.classList.remove('img-skeleton')"
        />
      </div>
      <div class="product-info">
        <div class="product-brand">${p.brand}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-specs">
          ${p.specs.map(s => `<span class="spec-tag">${s}</span>`).join('')}
        </div>
        <div class="product-footer">
          <div class="product-price">
            ${
              p.orig
                ? `<span class="orig">₱${p.orig.toLocaleString()}</span>`
                : ''
            }
            ₱${p.price.toLocaleString()}
          </div>
          <button class="add-to-cart" onclick="addToCart(${
            p.id
          })" aria-label="Add ${p.name} to cart">+ Cart</button>
        </div>
      </div>`

          // HOVER EVENT: card mouse glow
          card.addEventListener('mousemove', e => {
            const r = card.getBoundingClientRect()
            card.style.setProperty('--mx', `${e.clientX - r.left}px`)
            card.style.setProperty('--my', `${e.clientY - r.top}px`)
          })

          // HOVER EVENT: button text swap
          const btn = card.querySelector('.add-to-cart')
          btn.addEventListener('mouseenter', () => {
            btn.textContent = '🛒 Add'
          })
          btn.addEventListener('mouseleave', () => {
            btn.textContent = '+ Cart'
          })

          grid.appendChild(card)
        })

        initScrollReveal()
      }

      /* =============================================
   FILTER BUTTONS — CLICK EVENT
============================================= */
      document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          document
            .querySelectorAll('.filter-btn')
            .forEach(b => b.classList.remove('active'))
          btn.classList.add('active')
          renderProducts(btn.dataset.filter)
          showToast(`🔍 Showing: ${btn.textContent.trim()}`, 'info')
        })
      })

      /* =============================================
   SIDEBAR — BUTTON CLICK EVENTS
============================================= */
      function openSidebar() {
        document.getElementById('sidebar').classList.add('open')
        document.getElementById('sidebar-overlay').classList.add('active')
        document
          .getElementById('menu-btn')
          .setAttribute('aria-expanded', 'true')
      }
      function closeSidebar() {
        document.getElementById('sidebar').classList.remove('open')
        if (!document.getElementById('cart-panel').classList.contains('open'))
          document.getElementById('sidebar-overlay').classList.remove('active')
        document
          .getElementById('menu-btn')
          .setAttribute('aria-expanded', 'false')
      }
      document.getElementById('menu-btn').addEventListener('click', openSidebar)
      document
        .getElementById('sidebar-close')
        .addEventListener('click', closeSidebar)
      document
        .getElementById('sidebar-overlay')
        .addEventListener('click', () => {
          closeSidebar()
          closeCart()
        })

      /* =============================================
   CART — ADD, REMOVE, OPEN, CLOSE
============================================= */
      let cart = []

      function addToCart(id) {
        const p = PRODUCTS.find(x => x.id === id)
        const existing = cart.find(x => x.id === id)
        if (existing) existing.qty++
        else cart.push({ ...p, qty: 1 })
        updateCartUI()
        showToast(
          `💻 ${p.name.split(' ').slice(0, 3).join(' ')} added!`,
          'success'
        )
      }
      function removeFromCart(id) {
        cart = cart.filter(x => x.id !== id)
        updateCartUI()
        showToast('🗑️ Item removed.', 'info')
      }
      function updateCartUI() {
        const count = cart.reduce((a, b) => a + b.qty, 0)
        document.getElementById('cart-count').textContent = count
        const itemsEl = document.getElementById('cart-items')
        const footer = document.getElementById('cart-footer')
        if (cart.length === 0) {
          itemsEl.innerHTML =
            '<div class="cart-empty"><span>🛒</span>Your cart is empty.<br/>Find your perfect laptop below!</div>'
          footer.style.display = 'none'
        } else {
          itemsEl.innerHTML = cart
            .map(
              item => `
      <div class="cart-item">
        <img class="cart-item-img" src="${item.img}" alt="${item.alt}"
          onerror="this.style.background='var(--bg3)';this.removeAttribute('src')"/>
        <div class="cart-item-info">
          <strong>${item.name}</strong>
          <span class="price">₱${(item.price * item.qty).toLocaleString()} × ${
                item.qty
              }</span>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart(${
          item.id
        })" aria-label="Remove">✕</button>
      </div>`
            )
            .join('')
          const total = cart.reduce((a, b) => a + b.price * b.qty, 0)
          document.getElementById('cart-total-price').textContent =
            '₱' + total.toLocaleString()
          footer.style.display = 'block'
        }
      }
      function openCart() {
        document.getElementById('cart-panel').classList.add('open')
        document.getElementById('sidebar-overlay').classList.add('active')
      }
      function closeCart() {
        document.getElementById('cart-panel').classList.remove('open')
        if (!document.getElementById('sidebar').classList.contains('open'))
          document.getElementById('sidebar-overlay').classList.remove('active')
      }
      document
        .getElementById('cart-open-btn')
        .addEventListener('click', openCart)
      document.getElementById('cart-close').addEventListener('click', closeCart)
      function handleCheckout() {
        cart = []
        updateCartUI()
        closeCart()
        showToast(
          '🎉 Order placed! Thank you for shopping with ByteForge!',
          'success'
        )
      }

      /* =============================================
   KEYBOARD EVENTS
   ESC = close panels, M = menu, C = cart,
   / = shortcuts, P = products
============================================= */
      document.addEventListener('keydown', e => {
        const key = e.key.toLowerCase()
        const inInput = ['input', 'textarea', 'select'].includes(
          e.target.tagName.toLowerCase()
        )

        if (e.key === 'Escape') {
          closeSidebar()
          closeCart()
          closeShortcutsModal()
          return
        }
        if (inInput) return

        if (key === 'm') openSidebar()
        if (key === 'c') openCart()
        if (key === '/') {
          e.preventDefault()
          openShortcutsModal()
        }
        if (key === 'p') scrollToProducts()
      })

      /* =============================================
   SHORTCUTS MODAL
============================================= */
      function openShortcutsModal() {
        document.getElementById('shortcuts-modal').classList.add('open')
      }
      function closeShortcutsModal() {
        document.getElementById('shortcuts-modal').classList.remove('open')
      }
      document
        .getElementById('modal-close-btn')
        .addEventListener('click', closeShortcutsModal)
      document
        .getElementById('shortcuts-modal')
        .addEventListener('click', e => {
          if (e.target === document.getElementById('shortcuts-modal'))
            closeShortcutsModal()
        })

      /* =============================================
   SCROLL EVENT
   - Drives progress bar
   - Triggers topbar style
   - Runs scroll reveal
============================================= */
      window.addEventListener('scroll', () => {
        const scrollY = window.scrollY
        const docH = document.documentElement.scrollHeight - window.innerHeight
        document.getElementById('scroll-progress').style.width =
          (scrollY / docH) * 100 + '%'
        document
          .getElementById('topbar')
          .classList.toggle('scrolled', scrollY > 50)
        checkReveal()
      })

      /* =============================================
   SCROLL REVEAL — elements fade up into view
============================================= */
      function initScrollReveal() {
        setTimeout(checkReveal, 80)
      }
      function checkReveal() {
        document.querySelectorAll('.reveal').forEach(el => {
          if (el.getBoundingClientRect().top < window.innerHeight - 50)
            el.classList.add('visible')
        })
      }

      /* =============================================
   VIDEO / IMAGE PARALLAX EFFECT
   The hero background video moves at 0.4x
   scroll speed — slower than content = parallax.
   This creates a depth illusion as you scroll.
============================================= */
      function initParallax() {
        const videoBg = document.getElementById('hero-video-bg')
        if (!videoBg) return
        window.addEventListener(
          'scroll',
          () => {
            // Parallax: video lags behind scroll by 40%
            videoBg.style.transform = `translateY(${
              window.scrollY * 0.45
            }px) scale(1.1)`
          },
          { passive: true }
        )
      }

      /* =============================================
   WINDOW RESIZE EVENT
   Displays live window dimensions
============================================= */
      let resizeTimer
      function updateWinSize() {
        document.getElementById(
          'win-size'
        ).textContent = `${window.innerWidth} × ${window.innerHeight}`
      }
      window.addEventListener('resize', () => {
        updateWinSize()
        const el = document.getElementById('resize-indicator')
        el.classList.add('show')
        clearTimeout(resizeTimer)
        resizeTimer = setTimeout(() => el.classList.remove('show'), 1600)
      })

      /* =============================================
   FORM SUBMISSION EVENT + VALIDATION
============================================= */
      document
        .getElementById('form-submit-btn')
        .addEventListener('click', () => {
          let valid = true
          const name = document.getElementById('f-name')
          const email = document.getElementById('f-email')
          const msg = document.getElementById('f-msg')

          // Reset all errors
          ;[
            [name, 'err-name'],
            [email, 'err-email'],
            [msg, 'err-msg']
          ].forEach(([el, errId]) => {
            el.classList.remove('error')
            document.getElementById(errId).classList.remove('show')
          })

          if (!name.value.trim()) {
            name.classList.add('error')
            document.getElementById('err-name').classList.add('show')
            valid = false
          }
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
            email.classList.add('error')
            document.getElementById('err-email').classList.add('show')
            valid = false
          }
          if (!msg.value.trim()) {
            msg.classList.add('error')
            document.getElementById('err-msg').classList.add('show')
            valid = false
          }

          if (valid) {
            document.getElementById('form-body').style.display = 'none'
            document.getElementById('form-success').style.display = 'block'
            showToast('📨 Message sent!', 'success')
          } else {
            showToast('⚠️ Please complete all required fields.', 'error')
          }
        })

      /* =============================================
   VIDEO EVENTS — play, pause, ended
============================================= */
      const video = document.getElementById('promo-video')
      const overlay = document.getElementById('video-overlay')
      const playBtn = document.getElementById('play-btn')

      function setVideoStatus(text, type) {
        document.getElementById(
          'video-status'
        ).innerHTML = `<span class="tag ${type}">${text}</span>`
      }

      // CLICK EVENT: play/pause toggle
      playBtn.addEventListener('click', () => {
        video.paused ? video.play() : video.pause()
      })

      // KEYBOARD EVENT: space/enter on play button
      playBtn.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          video.paused ? video.play() : video.pause()
        }
      })

      // VIDEO EVENTS
      video.addEventListener('play', () => {
        overlay.classList.add('hidden')
        playBtn.textContent = '⏸'
        setVideoStatus('▶️ Playing...', 'playing')
        showToast('▶️ Video started', 'info')
      })
      video.addEventListener('pause', () => {
        overlay.classList.remove('hidden')
        playBtn.textContent = '▶'
        setVideoStatus('⏸ Paused', 'paused')
      })
      video.addEventListener('ended', () => {
        overlay.classList.remove('hidden')
        playBtn.textContent = '↺'
        setVideoStatus('✅ Ended — click to replay', 'ended')
        showToast('🏁 Video finished!', 'info')
      })
      video.addEventListener('error', () => {
        setVideoStatus('⚠️ Video unavailable', 'paused')
      })

      /* =============================================
   CUSTOM CURSOR
============================================= */
      const cursor = document.getElementById('cursor')
      const cursorRing = document.getElementById('cursor-ring')
      let mx = 0,
        my = 0,
        rx = 0,
        ry = 0

      document.addEventListener('mousemove', e => {
        mx = e.clientX
        my = e.clientY
      })

      ;(function animateCursor() {
        cursor.style.left = mx + 'px'
        cursor.style.top = my + 'px'
        rx += (mx - rx) * 0.13
        ry += (my - ry) * 0.13
        cursorRing.style.left = rx + 'px'
        cursorRing.style.top = ry + 'px'
        requestAnimationFrame(animateCursor)
      })()

      document.querySelectorAll('a, button, [role="button"]').forEach(el => {
        el.addEventListener('mouseenter', () => {
          cursor.style.width = '20px'
          cursor.style.height = '20px'
          cursorRing.style.width = '54px'
          cursorRing.style.height = '54px'
        })
        el.addEventListener('mouseleave', () => {
          cursor.style.width = '12px'
          cursor.style.height = '12px'
          cursorRing.style.width = '38px'
          cursorRing.style.height = '38px'
        })
      })

      /* =============================================
   TOAST UTILITY
============================================= */
      function showToast(msg, type = 'info') {
        const icons = { success: '✅', info: 'ℹ️', error: '❌' }
        const t = document.createElement('div')
        t.className = `toast ${type}`
        t.innerHTML = `<span class="t-icon">${icons[type]}</span><span>${msg}</span>`
        document.getElementById('toast-container').appendChild(t)
        setTimeout(() => {
          t.style.opacity = '0'
          setTimeout(() => t.remove(), 350)
        }, 3200)
      }

      function scrollToProducts() {
        document
          .getElementById('products-sec')
          .scrollIntoView({ behavior: 'smooth' })
      }

      // Trigger reveal on full load
      window.addEventListener('load', checkReveal)
