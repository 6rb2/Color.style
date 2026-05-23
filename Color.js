$('.label.bg.d-flex.fl').hide();

$('<div class="custom-links-bar" style="width:100%;display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px;justify-content:space-between;"><a id="des_link1" class="label label-primary custom-nav-btn" target="_blank" href="https://07z.net">شات بحــه</a><a id="des_link2" class="label label-primary custom-nav-btn" target="_blank" href="https://8moud.com">شات غمـوض</a><a id="des_link3" class="label label-primary custom-nav-btn" target="_blank" href="https://chatmalaki.com">شات ملاكـي</a></div><div class="color-switcher-container"><span class="switcher-title">تغيير المظهر:</span><button class="btn-color color-none" onclick="changeSiteColor(\'none\')" title="الافتراضي"></button><button class="btn-color color-co2" onclick="changeSiteColor(\'Co2\')" title="البنفسجي"></button><button class="btn-color color-co3" onclick="changeSiteColor(\'Co3\')" title="الأزرق"></button><button class="btn-color color-co4" onclick="changeSiteColor(\'Co4\')" title="الفيروزي"></button><button class="btn-color color-co5" onclick="changeSiteColor(\'Co5\')" title="العنابي"></button><button class="btn-color color-co6" onclick="changeSiteColor(\'Co6\')" title="الرمادي"></button><button class="btn-color color-co7" onclick="changeSiteColor(\'Co7\')" title="البني"></button><button class="btn-color color-co8" onclick="changeSiteColor(\'Co8\')" title="الداكن"></button></div>').insertBefore(".nav-tabs");
$('<style id="dynamic-site-colors">.color-switcher-container { display: flex; align-items: center; gap: 10px; padding: 10px; background: #f8f9fa; border-radius: 5px; margin-bottom: 10px; width: fit-content; font-family: sans-serif; direction: rtl; } .switcher-title { font-size: 14px; color: #333; font-weight: bold; } .btn-color { width: 25px; height: 25px; border-radius: 50%; border: 2px solid #fff; box-shadow: 0 0 4px rgba(0,0,0,0.2); cursor: pointer; transition: transform 0.2s; } .btn-color:hover { transform: scale(1.1); } .color-none { background: linear-gradient(45deg, #111 50%, #fff 50%); } .color-co2 { background-color: #8e44ad; } .color-co3 { background-color: #2980b9; } .color-co4 { background-color: #1abc9c; } .color-co5 { background-color: #c0392b; } .color-co6 { background-color: #757575; } .color-co7 { background-color: #795548; } .color-co8 { background-color: #464E62; } #des_link1, #des_link2, #des_link3 { height: 27px !important; line-height: 27px !important; padding: 0 5px !important; display: inline-flex !important; align-items: center !important; justify-content: center !important; background: linear-gradient(90deg, #6b5b95, #88b0b3, #b5c6a3, #6b5b95); background-size: 300% 100%; animation: gradientMove 4s ease infinite; border: none; color: #fff !important; } @keyframes gradientMove { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } } .custom-nav-btn { flex: 1 1 calc(25% - 8px); min-width: 95px; padding: 8px 5px !important; font-size: 13px !important; text-align: center !important; border-radius: 24px !important; box-sizing: border-box !important; text-decoration: none !important; display: inline-block; }</style>').insertBefore("body");

function changeSiteColor(theme) {
    var styleElement = document.getElementById("dynamic-site-colors");
    var baseStyles = '.color-switcher-container { display: flex; align-items: center; gap: 10px; padding: 10px; background: #f8f9fa; border-radius: 5px; margin-bottom: 10px; width: fit-content; font-family: sans-serif; direction: rtl; } .switcher-title { font-size: 14px; color: #333; font-weight: bold; } .btn-color { width: 25px; height: 25px; border-radius: 50%; border: 2px solid #fff; box-shadow: 0 0 4px rgba(0,0,0,0.2); cursor: pointer; transition: transform 0.2s; } .btn-color:hover { transform: scale(1.1); } .color-none { background: linear-gradient(45deg, #111 50%, #fff 50%); } .color-co2 { background-color: #8e44ad; } .color-co3 { background-color: #2980b9; } .color-co4 { background-color: #1abc9c; } .color-co5 { background-color: #c0392b; } .color-co6 { background-color: #757575; } .color-co7 { background-color: #795548; } .color-co8 { background-color: #464E62; } #des_link1, #des_link2, #des_link3 { height: 27px !important; line-height: 27px !important; padding: 0 5px !important; display: inline-flex !important; align-items: center !important; justify-content: center !important; background: linear-gradient(90deg, #6b5b95, #88b0b3, #b5c6a3, #6b5b95); background-size: 300% 100%; animation: gradientMove 4s ease infinite; border: none; color: #fff !important; } @keyframes gradientMove { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } } .custom-nav-btn { flex: 1 1 calc(25% - 8px); min-width: 95px; padding: 8px 5px !important; font-size: 13px !important; text-align: center !important; border-radius: 24px !important; box-sizing: border-box !important; text-decoration: none !important; display: inline-block; }';
    
    if (theme === 'none') {
        styleElement.innerHTML = baseStyles;
        return;
    }
    
    var colorMap = {
        'Co2': '#8e44ad',
        'Co3': '#2980b9',
        'Co4': '#1abc9c',
        'Co5': '#c0392b',
        'Co6': '#757575',
        'Co7': '#795548',
        'Co8': '#464E62'
    };
    
    var targetColor = colorMap[theme];
    var customStyles = '\
        .bg, .label-primary, .btn-primary, .bg-primary, .btn-des, .ae, \
        .stopic.corner.dots, .smsg.corner.dots, label.ae.label.label-primary, \
        label.label.fr.label-primary, label.fl.nosel.label.pnhead, \
        button.btn.btn-primary.hand.borderg.corner.fa.fa-ban, \
        a.btn.minix.fa.fa-comment.fr, button.ae.fa.label.label-primary.fa-user, \
        button#pmb, button#brooms, button.ae.label.label-primary.fa.fa-gear, \
        button.ae.fa.label.label-primary.fa-commenting, .btn-primary.mini.fl, \
        .th-mic-chat, .TH_ROOM_TH_TAB_V3.active, .TH_BC_TAB_CHAT_V3.active, \
        .TH_BC_TAB_WALL_V3.active, .mic_chat { \
            background-color: ' + targetColor + ' !important; \
            border-color: ' + targetColor + ' !important; \
            color: #ffffff !important; \
            background-image: none !important; \
        }';
        
    styleElement.innerHTML = baseStyles + customStyles;
}
