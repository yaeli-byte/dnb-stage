
(function () {
  var HTML = "<section class=\"ig3\" dir=\"rtl\"><div class=\"ig3__card\"><div class=\"ig3__copy\"><div class=\"ig3__eb\"><i></i>אינטגרציות</div><h2>הנתונים של <span dir=\"ltr\">D&amp;B</span>,<br>בתוך המערכות שלכם</h2><p>מתחברים דרך <span dir=\"ltr\">D&amp;B Connect</span> או באינטגרציית נתונים ל-<span dir=\"ltr\">ERP</span>, והמידע מתעדכן במקום שבו הצוות כבר עובד.</p><a class=\"dnb-btn dnb-btn--lite\" href=\"#\"><span class=\"dnb-btn__badge\"><img src=\"fig/btn-arrow-dark.svg\" alt=\"\"></span><span class=\"dnb-btn__label\">לפרטים על האינטגרציות</span></a></div><ul class=\"ig3__logos\" aria-label=\"מערכות מחוברות\"><li><img src=\"fig/integ/priority.png\" alt=\"Priority\" width=\"132\" height=\"64\"></li><li><img src=\"fig/integ/changebox.png\" alt=\"ChangeBox\" width=\"132\" height=\"64\"></li><li><img src=\"fig/integ/cav.png\" alt=\"CAV Systems\" width=\"132\" height=\"64\"></li></ul></div></section>";
  [].forEach.call(document.querySelectorAll('[data-sec="integ"]'), function (slot) {
    var box = document.createElement('div');
    box.innerHTML = HTML;
    var sec = box.firstElementChild;
    if (sec) slot.parentNode.replaceChild(sec, slot);
  });
})();
