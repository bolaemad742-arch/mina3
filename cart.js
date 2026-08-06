        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        const container = document.getElementById('cart-items-container');
        const cartCountElement = document.getElementById('cart-count');

        // 2. دالة تحديث عداد المنتجات في الصفحة
        function updateCartCount() {
            cartCountElement.innerText = cart.length;
        }

        // 3. دالة عرض المنتجات داخل صفحة السلة
        function displayCart() {
            container.innerHTML = ""; // تفريغ القائمة قبل إعادة تعبئتها
            updateCartCount(); // تحديث العداد

            if (cart.length === 0) {
                container.innerHTML = "<p style='color: #666; font-size: 18px;'>سلة المشتريات فارغة حالياً.</p>";
                return;
            }

            // رسم كل منتج موجود في السلة
            cart.forEach((product, index) => {
                const itemCard = document.createElement('div');
                itemCard.style.cssText = "display: flex; align-items: center; justify-content: space-between; width: 450px; background: white; padding: 15px; border-radius: 8px; border: 1px solid #ddd; box-shadow: 0 2px 5px rgba(0,0,0,0.05);";
                
                itemCard.innerHTML = `
                    <img src="${product.img}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 5px;">
                    <div style="text-align: right; flex-grow: 1; margin-right: 15px;">
                        <h4 style="margin: 0 0 5px 0; color: #2c1d11;">${product.title}</h4>
                        <span style="color: #d4a373; font-weight: bold;">${product.price}</span>
                    </div>
                    <button onclick="removeItem(${index})" style="background-color: #ff4d4d; color: white; border: none; padding: 8px 12px; border-radius: 5px; cursor: pointer; font-size: 14px;">حذف</button>
                `;
                container.appendChild(itemCard);
            });
        }

        // 4. دالة حذف منتج معين عند الضغط على زر "حذف"
        window.removeItem = function(index) {
            cart.splice(index, 1); // حذف العنصر من المصفوفة بناءً على رقمه المسلسل
            localStorage.setItem('cart', JSON.stringify(cart)); // تحديث الذاكرة
            displayCart(); // إعادة عرض السلة وتحديث العداد فوراً
        }

        // تشغيل دالة العرض فور فتح الصفحة
        displayCart();

        // 5. زر إتمام الطلب عبر واتساب وتجميع تفاصيل المنتجات في رسالة جاهزة
        document.getElementById('checkout-whatsapp').addEventListener('click', function() {
            if (cart.length === 0) {
                alert('سلة المشتريات فارغة، يجيب إضافة منتجات أولاً!');
                return;
            }

            let message = "مرحباً، أريـد طلب المنتجات التالية:%0A";
            cart.forEach(item => {
                message += `- ${item.title} (${item.price})%0A`;
            });
            
            // استبدل الرقم أدناه برقم واتساب محل قريبك الفعلي
            let whatsappUrl = `https://wa.me/201203020285?text=${message}`;
            window.open(whatsappUrl, '_blank');
        });