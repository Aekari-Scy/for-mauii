const $ = id => document.getElementById(id);

// place the charms evenly around each ring
document.querySelectorAll('.ring').forEach(ring => {
  const icons = ring.dataset.icons.split(',');
  icons.forEach((icon, i) => {
    const a = i / icons.length * Math.PI * 2;
    ring.insertAdjacentHTML('beforeend',
      `<span style="left:${50 + 50 * Math.cos(a)}%;top:${50 + 50 * Math.sin(a)}%"><b>${icon}</b></span>`);
  });
});

$('gift').onclick = () => {
  $('gift').classList.add('open');
  setTimeout(() => $('letter').showModal(), 700);
};
$('close').onclick = () => $('letter').close();
$('letter').onclose = () => $('gift').classList.remove('open');

// your message
$('msg').textContent = 'HIII MAUIIIII so i know po na we barely interact, but i still want to send you something since may nagawa din ako na hindi mo po nagustuhan and it keeps bothering me po, just worried nga na baka inis or galit ka sakin kasi diba ang kulit ko nnung paulit ulit akong pumasok sa lobby kahit ilan beses mo na po ako kinick but i still insist na pumasok, akala ko kasi ayaw mo po sakin, im sorry po again, ill behave na next time hehe i just want to make it up to you pooo, kaya din nagawa ko na gawin itong link to vent din and masabi mga gusto ko sabihin, this link is made by code i hope you like it po, sana maging friends tayooo cux i reallyyyyy reallyyyyyy want to get close to all of you, merry christmas and happy new yearrr mauiiiii take care always and enjoy your day po alwasyssss mwuahhh >w<';