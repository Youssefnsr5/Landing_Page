function orderNow() {
  alert("شكراً لاختيارك مطعم النخيل! سيتم تحويلك لصفحة الطلب قريباً.");
}

// تفاعل على عناصر القائمة
document.addEventListener("DOMContentLoaded", () => {
  const menuItems = document.querySelectorAll(".menu-items .item");
  
  menuItems.forEach(item => {
    item.addEventListener("click", () => {
      const dishName = item.querySelector("h3").innerText;
      alert(`لقد اخترت: ${dishName} 🍽️`);
    });
  });

  // تفاعل على روابط القائمة
  const navLinks = document.querySelectorAll("nav ul li a");
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      alert(`تم الانتقال إلى قسم: ${link.innerText}`);
    });
  });

  // تفاعل على شريط التواصل
  const contactSection = document.querySelector(".contact");
  contactSection.addEventListener("mouseenter", () => {
    console.log("أنت الآن في قسم التواصل 📞");
  });
});