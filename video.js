const ids=['1RdbcBtpEUK6501pc6yaIvwo9UfSnOg02k1uHxat00xR3w','t1TbTB8M1VYHkhxBuap4A8Vm1x015HTHyuQxqchDBago','6yvj9SR5bjmXq9N3ak7gy427RwUs8R2ZoH4ndA7Q1018'];
document.querySelectorAll('video').forEach((video,i)=>{
 const id=ids[i],url='https://stream.mux.com/'+id+'.m3u8';
 video.poster='https://image.mux.com/'+id+'/thumbnail.jpg?width=800';
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 if(video.canPlayType('application/vnd.apple.mpegurl'))video.src=url;
 else if(window.Hls&&Hls.isSupported()){const stream=new Hls();stream.loadSource(url);stream.attachMedia(video)}
});
