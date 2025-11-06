(() => {

	let yOffset = 0; // window.pageYOffset 대신 쓸 변수
	let prevScrollHeight = 0; // 현재 스크롤 위치(yOffset)보다 이전에 위치한 스크롤 섹션들의 스크롤 높이값의 합
	let currentScene = 0; // 현재 활성화된(눈 앞에 보고있는) 씬(scroll-section)
	let enterNewScene = false; // 새로운 scene이 시작된 순간 true
	let acc = 0.2;
	let delayedYOffset = 0;
	let rafId;
	let rafState;

	const header = document.querySelector('header');
	

	const sceneInfo = [
		{
			// 0
			type: 'sticky',
			heightNum: 5, // 브라우저 높이의 5배로 scrollHeight 세팅
			scrollHeight: 0,
			objs: {
				container: document.querySelector('#scroll-section-0'),
				messageA: document.querySelector('#scroll-section-0 .main-message.a'),
				messageB: document.querySelector('#scroll-section-0 .main-message.b'),
				bibiLogo: document.querySelector('#scroll-section-0 .bibi-logo'),
				pencil: document.querySelector('#scroll-section-0 .pencil'),
				ribbonPath: document.querySelector('.ribbon-path path'),
				header : document.querySelector('header'),
			},
			values: {
				messageA_opacity_in: [0, 1, { start: 0.1, end: 0.2 }],
				messageB_opacity_in: [0, 1, { start: 0.3, end: 0.45 }],
				messageA_margin_in: [3, 0, { start: 0.1, end: 0.2 }],
				messageA_opacity_out: [1, 0, { start: 0.3, end: 0.4 }],
				messageB_opacity_out: [1, 0, { start: 0.5, end: 0.6 }],
				messageA_margin_out: [0, -3, { start: 0.3, end: 0.4 }],
				bibiLogo_width_in: [2500, 150, { start: 0.1, end: 0.4 }],
				bibiLogo_width_out: [150, 60, { start: 0.4, end: 0.8 }],
				bibiLogo_translateX_in: [-15, -25, { start: 0.2, end: 0.4 }],
				bibiLogo_translateX_out: [-25, -50, { start: 0.4, end: 0.8 }],
				bibiLogo_opacity_out: [1, 0, { start: 0.8, end: 0.9 }],
				pencil_right: [-10, 70, { start: 0.3, end: 0.8 }],
				pencil_bottom: [-80, 100, { start: 0.3, end: 0.8 }],
				pencil_rotate: [-120, -200, { start: 0.3, end: 0.8 }],
				path_dashoffset_in: [1401, 0, { start: 0.2, end: 0.4 }],
				path_dashoffset_out: [0, -1401, { start: 0.6, end: 0.8 }]
			}
		},
		{
			// 1
			type: 'sticky',
			heightNum: 5, // type normal에서는 필요 없음
			scrollHeight: 0,
			objs: {
				container: document.querySelector('#scroll-section-1'),
				content: document.querySelector('#scroll-section-1 .content-wrap'),
				messageA : document.querySelector('#scroll-section-1 h6.sticky-elem'),
				chacwrap: document.querySelector('#scroll-section-1 .character-wrap'),
				imgwrap: document.querySelector('#scroll-section-1 .personal-image-wrap'),
				dim: document.querySelector('#scroll-section-1 .dim'),
			},
			values: {
				messageA_opacity_in: [0, 1, { start: 0.1, end: 0.2 }],
				messageA_opacity_out: [1, 0, { start: 0.2, end: 0.3 }],
				messageA_margin_in: [3, 0, { start: 0.1, end: 0.2 }],
				messageA_margin_out: [0, -3, { start: 0.2, end: 0.3 }],
				dim_opacity_in: [0, 1, { start: 0.4, end: 0.5 }],
				dim_opacity_out: [1, 0, { start: 0.7, end: 0.8 }],
				dim_zindex_in: [10, -1, { start: 0.4, end: 0.5 }],
				dim_zindex_out: [-1, 10, { start: 0.7, end: 0.8 }],
				chacwrap_opacity_in: [0, 1, { start: 0.4, end: 0.5 }],
				chacwrap_opacity_out: [1, 0, { start: 0.7, end: 0.8 }],
				imgwrap_opacity_in: [0, 1, { start: 0.4, end: 0.5 }],
				imgwrap_opacity_out: [1, 0, { start: 0.7, end: 0.8 }],
			}
		},
		{
			// 2
			type: 'normal',
			// heightNum: 5,
			scrollHeight: 0,
			objs: {
				container: document.querySelector('#scroll-section-2'),
				content: document.querySelector('#scroll-section-2 .content-wrap')
			},
		},
		{
			// 3
			type: 'sticky',
			heightNum: 5,
			scrollHeight: 0,
			objs: {
				container: document.querySelector('#scroll-section-3'),
				content: document.querySelector('#scroll-section-3 .content-wrap'),
				aboutwrap : document.querySelector('#scroll-section-3 .about-wrap'),
				contactwrap : document.querySelector('#scroll-section-3 .contact-wrap'),
				lastmessage : document.querySelector('#scroll-section-3 .last-message')
			},
			values:{
				aboutwrap_opacity_in : [0,1, {start : 0.1, end : 0.2}],
				aboutwrap_opacity_out : [1,0, {start : 0.3, end : 0.4}],
				aboutwrap_margin_in : [3,0, {start : 0.1, end : 0.2}],
				aboutwrap_margin_out : [0,-3, {start : 0.3, end : 0.4}],
				aboutwrap_zindex_in : [0,1, {start : 0.1, end : 0.2}],
				aboutwrap_zindex_out : [1,0, {start : 0.3, end : 0.4}],
				contactwrap_opacity_in : [0,1, {start : 0.4, end : 0.5}],
				contactwrap_opacity_out : [1,0, {start : 0.6, end : 0.7}],
				contactwrap_margin_in : [3,0, {start : 0.4, end : 0.5}],
				contactwrap_margin_out : [0,-3, {start : 0.6, end : 0.7}],
				contactwrap_zindex_in : [0,1, {start : 0.4, end : 0.5}],
				contactwrap_zindex_out : [1,0, {start : 0.6, end : 0.7}],
				lastmessage_opacity_in : [0,1, {start : 0.68, end : 0.78}],
			}
		},
	];

	// function setCanvasImages() {

	// 	let imgElem3;
	// 	for (let i = 0; i < sceneInfo[3].objs.imagesPath.length; i++) {
	// 		imgElem3 = new Image();
	// 		imgElem3.src = sceneInfo[3].objs.imagesPath[i];
	// 		sceneInfo[3].objs.images.push(imgElem3);
	// 	}
	// }

	// function headerCheckColor() {
	// 	if (yOffset > 44) {
	// 		document.querySelector('header').classList.add('local-nav-sticky');
	// 	} else {
	// 		document.querySelector('header').classList.remove('local-nav-sticky');
	// 	}
	// }

	function setLayout() {
		// 각 스크롤 섹션의 높이 세팅
		for (let i = 0; i < sceneInfo.length; i++) {
			if (sceneInfo[i].type === 'sticky') {
				sceneInfo[i].scrollHeight = sceneInfo[i].heightNum * window.innerHeight;
			} else if (sceneInfo[i].type === 'normal')  {
				sceneInfo[i].scrollHeight = sceneInfo[i].objs.content.offsetHeight;
			}
            sceneInfo[i].objs.container.style.height = `${sceneInfo[i].scrollHeight}px`;
		}

		yOffset = window.pageYOffset;

		let totalScrollHeight = 0;
		for (let i = 0; i < sceneInfo.length; i++) {
			totalScrollHeight += sceneInfo[i].scrollHeight;
			if (totalScrollHeight >= yOffset) {
				currentScene = i;
				break;
			}
		}
		document.body.setAttribute('id', `show-scene-${currentScene}`);

		const heightRatio = window.innerHeight / 1080;
	}

	function calcValues(values, currentYOffset) {
		let rv;
		// 현재 씬(스크롤섹션)에서 스크롤된 범위를 비율로 구하기
		const scrollHeight = sceneInfo[currentScene].scrollHeight;
		const scrollRatio = currentYOffset / scrollHeight;

		if (values.length === 3) {
			// start ~ end 사이에 애니메이션 실행
			const partScrollStart = values[2].start * scrollHeight;
			const partScrollEnd = values[2].end * scrollHeight;
			const partScrollHeight = partScrollEnd - partScrollStart;

			if (currentYOffset >= partScrollStart && currentYOffset <= partScrollEnd) {
				rv = (currentYOffset - partScrollStart) / partScrollHeight * (values[1] - values[0]) + values[0];
			} else if (currentYOffset < partScrollStart) {
				rv = values[0];
			} else if (currentYOffset > partScrollEnd) {
				rv = values[1];
			}
		} else {
			rv = scrollRatio * (values[1] - values[0]) + values[0];
		}

		return rv;
	}

	function playAnimation() {
		const objs = sceneInfo[currentScene].objs;
		const values = sceneInfo[currentScene].values;
		const currentYOffset = yOffset - prevScrollHeight;
		const scrollHeight = sceneInfo[currentScene].scrollHeight;
		const scrollRatio = currentYOffset / scrollHeight;

		switch (currentScene) {
			case 0:

				//  header color set
				if(scrollRatio <= 0.65){
					objs.header.classList.remove('active');
				} else{
					objs.header.classList.add('active');
				}

				if (scrollRatio <= 0.25) {
					// in
					objs.messageA.style.opacity = calcValues(values.messageA_opacity_in, currentYOffset);
					objs.messageA.style.marginTop = `${calcValues(values.messageA_margin_in, currentYOffset)}%`;
				} else {
					// out
					objs.messageA.style.opacity = calcValues(values.messageA_opacity_out, currentYOffset);
					objs.messageA.style.marginTop = `${calcValues(values.messageA_margin_out, currentYOffset)}%`;
				}

				if (scrollRatio <= 0.55) {
					// in
					objs.messageB.style.opacity = calcValues(values.messageB_opacity_in, currentYOffset);
				} else {
					// out
					objs.messageB.style.opacity = calcValues(values.messageB_opacity_out, currentYOffset);
				}

				
				// 크기가 커져도 깨지지 않는 SVG의 장점을 살리기 위해 transform scale 대신 width를 조정
				if (scrollRatio <= 0.4) {
					objs.bibiLogo.style.width = `${calcValues(values.bibiLogo_width_in, currentYOffset)}vw`;
					objs.bibiLogo.style.transform = `translate(${calcValues(values.bibiLogo_translateX_in, currentYOffset)}%, -50%)`;
				} else {
					objs.bibiLogo.style.width = `${calcValues(values.bibiLogo_width_out, currentYOffset)}vw`;
					objs.bibiLogo.style.transform = `translate(${calcValues(values.bibiLogo_translateX_out, currentYOffset)}%, -50%)`;
				}

				// 빨간 리본 패스(줄 긋기)
				if (scrollRatio <= 0.5) {
					objs.ribbonPath.style.strokeDashoffset = calcValues(values.path_dashoffset_in, currentYOffset);
				} else {
					objs.ribbonPath.style.strokeDashoffset = calcValues(values.path_dashoffset_out, currentYOffset);
				}

				objs.bibiLogo.style.opacity = calcValues(values.bibiLogo_opacity_out, currentYOffset);
				objs.pencil.style.right = `${calcValues(values.pencil_right, currentYOffset)}%`;
				objs.pencil.style.bottom = `${calcValues(values.pencil_bottom, currentYOffset)}%`;
				objs.pencil.style.transform = `rotate(${calcValues(values.pencil_rotate, currentYOffset)}deg)`;

				break;

			case 1:

				header.classList.add('active');

				if (scrollRatio <= 0.15){
					objs.messageA.style.opacity = calcValues(values.messageA_opacity_in, currentYOffset);
					objs.messageA.style.marginTop = `${calcValues(values.messageA_margin_in, currentYOffset)}%`;
				} else {
					objs.messageA.style.opacity = calcValues(values.messageA_opacity_out, currentYOffset);
					objs.messageA.style.marginTop = `${calcValues(values.messageA_margin_out, currentYOffset)}%`;
				}

				if (scrollRatio <= 0.55) {
					// in
					objs.chacwrap.style.opacity = calcValues(values.chacwrap_opacity_in, currentYOffset);
					objs.dim.style.zIndex = calcValues(values.dim_zindex_in, currentYOffset);
					objs.dim.style.opacity = calcValues(values.dim_opacity_in, currentYOffset);
					objs.imgwrap.style.opacity = calcValues(values.imgwrap_opacity_in, currentYOffset);
					objs.dim.style.visibility = 'visible';
				} else {
					// out
					objs.chacwrap.style.opacity = calcValues(values.chacwrap_opacity_out, currentYOffset);
					objs.dim.style.zIndex = calcValues(values.dim_zindex_out, currentYOffset);
					objs.dim.style.opacity = calcValues(values.dim_opacity_out, currentYOffset);
					objs.imgwrap.style.opacity = calcValues(values.imgwrap_opacity_out, currentYOffset);
					objs.dim.style.visibility = 'visible';
				}


			break;

			case 2:
				header.classList.add('active');

				break;

			case 3:

				header.classList.add('active');

				if (scrollRatio <= 0.2) {
					// in
					objs.aboutwrap.style.opacity = calcValues(values.aboutwrap_opacity_in, currentYOffset);
					objs.aboutwrap.style.marginTop = `${calcValues(values.aboutwrap_margin_in, currentYOffset)}%`;
					objs.aboutwrap.style.zIndex = calcValues(values.aboutwrap_zindex_in, currentYOffset);
				} else {
					// out
					objs.aboutwrap.style.opacity = calcValues(values.aboutwrap_opacity_out, currentYOffset);
					objs.aboutwrap.style.marginTop = `${calcValues(values.aboutwrap_margin_out, currentYOffset)}%`;
					objs.aboutwrap.style.zIndex = calcValues(values.aboutwrap_zindex_out, currentYOffset);
					
				}	

				if (scrollRatio <= 0.55) {
					// in
					objs.contactwrap.style.opacity = calcValues(values.contactwrap_opacity_in, currentYOffset);
					objs.contactwrap.style.marginTop = `${calcValues(values.contactwrap_margin_in, currentYOffset)}%`;
					objs.contactwrap.style.zIndex = calcValues(values.contactwrap_zindex_in, currentYOffset);
					
				} else {
					// out
					objs.contactwrap.style.opacity = calcValues(values.contactwrap_opacity_out, currentYOffset);
					objs.contactwrap.style.marginTop = `${calcValues(values.contactwrap_margin_out, currentYOffset)}%`;
					objs.contactwrap.style.zIndex = calcValues(values.contactwrap_zindex_out, currentYOffset);
				}	
				
				if (scrollRatio <= 0.8) {
					// in
					objs.lastmessage.style.opacity = calcValues(values.lastmessage_opacity_in, currentYOffset);
					
				}

				break;
		}
	}

	function scrollLoop() {
		enterNewScene = false;
		prevScrollHeight = 0;

		for (let i = 0; i < currentScene; i++) {
			prevScrollHeight += sceneInfo[i].scrollHeight;
		}

		if (delayedYOffset < prevScrollHeight + sceneInfo[currentScene].scrollHeight) {
			document.body.classList.remove('scroll-effect-end');
		}

		if (delayedYOffset > prevScrollHeight + sceneInfo[currentScene].scrollHeight) {
			enterNewScene = true;
			if (currentScene === sceneInfo.length - 1) {
				document.body.classList.add('scroll-effect-end');
			}
			if (currentScene < sceneInfo.length - 1) {
				currentScene++;
			}
			document.body.setAttribute('id', `show-scene-${currentScene}`);
		}

		if (delayedYOffset < prevScrollHeight) {
			enterNewScene = true;
			// 브라우저 바운스 효과로 인해 마이너스가 되는 것을 방지(모바일)
			if (currentScene === 0) return;
			currentScene--;
			document.body.setAttribute('id', `show-scene-${currentScene}`);
		}

		if (enterNewScene) return;

		playAnimation();
	}

	function loop() {
		delayedYOffset = delayedYOffset + (yOffset - delayedYOffset) * acc;

        // 일부 기기에서 페이지 끝으로 고속 이동하면 body id가 제대로 인식 안되는 경우를 해결
        // 페이지 맨 위로 갈 경우: scrollLoop와 첫 scene의 기본 캔버스 그리기 수행
        if (delayedYOffset < 1) {
            scrollLoop();
        }
        // 페이지 맨 아래로 갈 경우: 마지막 섹션은 스크롤 계산으로 위치 및 크기를 결정해야할 요소들이 많아서 1픽셀을 움직여주는 것으로 해결
        if ((document.body.offsetHeight - window.innerHeight) - delayedYOffset < 1) {
            let tempYOffset = yOffset;
            scrollTo(0, tempYOffset - 1);
        }

		rafId = requestAnimationFrame(loop);

		if (Math.abs(yOffset - delayedYOffset) < 1) {
			cancelAnimationFrame(rafId);
			rafState = false;
		}
	}

	window.addEventListener('load', () => {
		setLayout(); // 중간에 새로고침 시, 콘텐츠 양에 따라 높이 계산에 오차가 발생하는 경우를 방지하기 위해 before-load 클래스 제거 전에도 확실하게 높이를 세팅하도록 한번 더 실행
        document.body.classList.remove('before-load');
        setLayout();

		// 중간에서 새로고침 했을 경우 자동 스크롤로 제대로 그려주기
        let tempYOffset = yOffset;
        let tempScrollCount = 0;
        if (tempYOffset > 0) {
            let siId = setInterval(() => {
                scrollTo(0, tempYOffset);
                tempYOffset += 5;

                if (tempScrollCount > 20) {
                    clearInterval(siId);
                }
                tempScrollCount++;
            }, 20);
        }

        window.addEventListener('scroll', () => {
            yOffset = window.pageYOffset;
            scrollLoop();
  			

  			if (!rafState) {
  				rafId = requestAnimationFrame(loop);
  				rafState = true;
  			}
  		});

  		window.addEventListener('resize', () => {
  			if (window.innerWidth > 900) {
				window.location.reload();
			}
  		});

  		window.addEventListener('orientationchange', () => {
			scrollTo(0, 0);
			setTimeout(() => {
				window.location.reload();
			}, 500);
  		});

  		document.querySelector('.loading').addEventListener('transitionend', (e) => {
  			document.body.removeChild(e.currentTarget);
  		});

	});

})();
