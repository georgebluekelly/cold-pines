/* Hide the top app bar on scroll down, show on scroll up. Standalone so no other script can break it. */
(function(){
  var bar=document.querySelector('.appbar');
  if(!bar)return;
  var hidden=false,last=0,lastEl=null,acc=0;
  function setHidden(h){
    if(h===hidden)return;
    hidden=h;
    document.body.classList.toggle('bar-hidden',h);
    bar.style.setProperty('transform',h?'translateY(-110%)':'none','important');
    bar.style.setProperty('transition','transform .25s ease','important');
  }
  function pos(){
    var se=document.scrollingElement||document.documentElement;
    var y=Math.max(window.pageYOffset||0,se?se.scrollTop:0,document.body.scrollTop||0);
    if(lastEl&&lastEl.scrollTop>y)y=lastEl.scrollTop;
    return y;
  }
  addEventListener('scroll',function(e){var t=e.target;if(t&&t.nodeType===1&&t!==document.body&&t!==document.documentElement)lastEl=t},{capture:true,passive:true});
  function tick(){
    var y=pos(),d=y-last;
    if(d!==0){
      if((d>0)===(acc>0))acc+=d;else acc=d;
      if(y<60)setHidden(false);
      else if(acc>8&&y>100)setHidden(true);
      else if(acc<-8)setHidden(false);
      last=y;
    }
    requestAnimationFrame(tick);
  }
  last=pos();
  requestAnimationFrame(tick);
})();
