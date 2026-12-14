// Vanilla JS فقط، ولا يضيف أي محتوى للصفحة (المحتوى كله في HTML: D8). الموقع يعمل كاملًا بدونه.
(function () {
  "use strict";

  // قائمة الموبايل (<details>): إغلاق بزر Escape أو النقر خارجها أو بعد اختيار رابط
  var menu = document.querySelector("details.mobile-nav");
  if (menu) {
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.open) { menu.open = false; menu.querySelector("summary").focus(); }
    });
    document.addEventListener("click", function (e) {
      if (menu.open && !menu.contains(e.target)) menu.open = false;
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) menu.open = false;
    });
  }

  // نموذج طلب عرض السعر: يجمع الإجابات في رسالة واتساب واحدة. لا يُرسل شيئًا لخادم الموقع
  var forms = document.querySelectorAll("form[data-quote]");
  Array.prototype.forEach.call(forms, function (form) {
    form.addEventListener("submit", function (e) {
      var action = form.getAttribute("action") || "";
      if (action.indexOf("https://wa.me/") !== 0) return;
      e.preventDefault();
      var val = function (name) {
        var el = form.querySelector('[name="' + name + '"]:checked') || form.querySelector('input[name="' + name + '"]:not([type="radio"])');
        return el ? el.value.trim() : "";
      };
      var lines = ["السلام عليكم، أريد عرض سعر لنقل عفش."];
      lines.push("نوع السكن: " + val("type"));
      lines.push("عدد الغرف: " + val("rooms"));
      if (val("from")) lines.push("من حي: " + val("from"));
      if (val("to")) lines.push("إلى حي: " + val("to"));
      var url = action + "?text=" + encodeURIComponent(lines.join("\n"));
      // ملاحظة: window.open مع "noopener" يُرجع null دائمًا، لذا نفصل الـ opener يدويًا
      var win = window.open(url, "_blank");
      if (win) win.opener = null;
      else window.location.href = url;
    });
  });
})();
