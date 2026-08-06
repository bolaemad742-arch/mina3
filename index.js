document.getElementById('checkout-whatsapp').addEventListener('click', function() {
    if (cart.length === 0) {
        alert('سلة المشتريات فارغة، يرجى إضافة منتجات أولاً!');
        return;
    }

    // 1. طلب بيانات العميل باستخدام نافذة إدخال بسيطة
    let customerName = prompt("أدخل اسمك الكريم:");
    if (!customerName) return; // لو ألغى، نوقف العملية

    let customerPhone = prompt("أدخل رقم هاتفك:");
    if (!customerPhone) return;

    let customerAddress = prompt("أدخل عنوان الاستلام بالتفصيل:");
    if (!customerAddress) return;

    // 2. تجهيز رسالة الواتساب بالبيانات والمنتجات
    let message = `مرحباً، أريد إتمام الطلب التالي:%0A%0A`;
    message += `👤 *الاسم:* ${customerName}%0A`;
    message += `📞 *الهاتف:* ${customerPhone}%0A`;
    message += `📍 *العنوان:* ${customerAddress}%0A%0A`;
    message += `🛒 *المنتجات المطلوبة:*%0A`;

    let total = 0;
    cart.forEach(item => {
        message += `- ${item.title} (${item.price})%0A`;
    });
    
    message += `%0Aشكراً لكم!`;

    // 3. فتح واتساب برقم قريبك ومعاك الرسالة كاملة
    let whatsappUrl = `https://wa.me/201234567890?text=${message}`; // استبدل الرقم برقم واتساب الحقيقي
    window.open(whatsappUrl, '_blank');
});