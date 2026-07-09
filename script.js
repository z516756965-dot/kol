// ==========================================
// 1. 数据驱动：海报模板配置库
// ==========================================
const posterTemplates = [
    {
        id: 'poster_1',
        title: '📢 福利活动海报',
        width: 3508,
        height: 3800,
        colors: { bg: '#D3010D', red: '#E20014', yellow: '#FBF2A5' },
        html: `
            <div contenteditable="true" style="width: 3508px; left: 0px; top: 98px; position: absolute; text-align: center; color: white; font-size: 220px; font-family: 'MiSans'; font-weight: 700; line-height: 192px; word-wrap: break-word">火花思维</div>
            <div style="width: 3508px; left: 0px; top: 390px; position: absolute; text-align: center">
                <span contenteditable="true" style="color: white; font-size: 190px; font-family: 'MiSans'; font-weight: 700; line-height: 156px; word-wrap: break-word">火花新思维*达人</span>
                <span contenteditable="true" style="color: var(--accent-yellow-text); font-size: 190px; font-family: 'MiSans'; font-weight: 700; line-height: 156px; word-wrap: break-word">6月重磅福利活动</span>
            </div>
            
            <div style="width: 3188px; height: 1072px; left: 160px; top: 629px; position: absolute; background: white; box-shadow: 0px 12px 24px rgba(0, 0, 0, 0.18); overflow: hidden; border-radius: 128px">
                <div style="width: 2970px; height: 760px; left: 108px; top: 122px; position: absolute; background: #FFF6E1; overflow: hidden; border-radius: 34px">
                    <div contenteditable="true" style="width: 330px; left: 122px; top: 171px; position: absolute; color: #3C1416; font-size: 76px; font-family: 'MiSans'; font-weight: 600; line-height: 92px; word-wrap: break-word">首发立减</div>
                    <div contenteditable="true" style="width: 390px; left: 441px; top: 153px; position: absolute; color: var(--accent-red-color); font-size: 110px; font-family: 'MiSans'; font-weight: 700; line-height: 116px; word-wrap: break-word">300元</div>
                    <div contenteditable="true" style="width: 420px; left: 122px; top: 294px; position: absolute; color: #3C1416; font-size: 58px; font-family: 'MiSans'; font-weight: 600; line-height: 72px; word-wrap: break-word">实际到手价</div>
                    <div style="width: 1076px; left: 86px; top: 404px; position: absolute">
                        <span contenteditable="true" style="color: var(--accent-red-color); font-size: 300px; font-family: 'MiSans'; font-weight: 700; line-height: 236px; word-wrap: break-word">5830</span>
                        <span contenteditable="true" style="color: var(--accent-red-color); font-size: 140px; font-family: 'MiSans'; font-weight: 700; line-height: 236px; word-wrap: break-word">元</span>
                    </div>
                    <div style="width: 0px; height: 566px; left: 1048px; top: 75px; position: absolute; outline: 4px #F1CC91 solid; outline-offset: -2px"></div>
                    <div contenteditable="true" data-autoflow-group="poster1-course-row" data-autoflow-order="1" data-autoflow-left="1230" data-autoflow-min-width="0" data-autoflow-padding-x="0" data-autoflow-gap="0" style="width: 280px; left: 1230px; top: 100px; position: absolute; color: var(--accent-red-color); font-size: 200px; font-family: 'MiSans'; font-weight: 700; line-height: 218px; white-space: nowrap; word-wrap: normal">64</div>
                    <div contenteditable="true" data-autoflow-group="poster1-course-row" data-autoflow-order="2" data-autoflow-min-width="0" data-autoflow-padding-x="0" data-autoflow-gap="0" style="width: 474px; left: 1510px; top: 153px; position: absolute; color: #3C1416; font-size: 188px; font-family: 'MiSans'; font-weight: 700; line-height: 116px; white-space: nowrap; word-wrap: normal">节课</div>
                    
                    <div data-autoflow-group="poster1-course-row" data-autoflow-order="3" data-autoflow-min-width="338" data-autoflow-gap="70" data-autoflow-measure="[contenteditable]" data-autoflow-padding-x="56" style="width: 338px; height: 116px; padding: 10px; left: 1940px; top: 153px; position: absolute; background: var(--accent-red-color); border-radius: 20px; justify-content: center; align-items: center; gap: 10px; display: inline-flex">
                        <div contenteditable="true" style="text-align: center; color: white; font-size: 70px; font-family: 'MiSans'; font-weight: 600; line-height: 56px; white-space: nowrap; word-wrap: normal">最高到手</div>
                    </div>
                    <div contenteditable="true" style="width: 1650px; left: 1230px; top: 348px; position: absolute; color: #3C1416; font-size: 72px; font-family: 'MiSans'; font-weight: 500; line-height: 116px; word-wrap: break-word">52节正价课+1节新手任务+4节伴读奖任+<br/>周分享任务做完最高可获得3节(6月加码活动)+<br/>达人专属2W火花币（可手动兑换4节）</div>
                </div>
                
                <div style="width: 585px; height: 132px; left: 213px; top: 121.74px; position: absolute; transform: rotate(-7deg); transform-origin: top left; background: #FFF9EE; overflow: hidden; border-radius: 34px; outline: 2px #ECB56F solid; outline-offset: -2px">
                    <div contenteditable="true" style="width: 514.77px; left: 41.20px; top: 35.30px; position: absolute; text-align: center; color: #3C1416; font-size: 68px; font-family: 'MiSans'; font-weight: 700; line-height: 70px; word-wrap: break-word">日常价 6130元</div>
                </div>
                
                <div style="width: 80px; left: 360px; top: 918px; position: absolute; text-align: center; color: var(--accent-red-color); font-size: 62px; font-family: 'MiSans'; font-weight: 700; line-height: 72px; word-wrap: break-word">▶</div>
                <div contenteditable="true" style="width: 2364px; left: 471px; top: 918px; position: absolute; color: #3C1416; font-size: 66px; font-family: 'MiSans'; font-weight: 400; line-height: 76px; word-wrap: break-word">温馨提示:8节任务赠课需完成对应任务方可领取，未完成任务无法获取课时。</div>
            </div>
            
            <div style="width: 3188px; height: 1900px; left: 160px; top: 1760px; position: absolute; background: white; box-shadow: 0px 12px 24px rgba(0, 0, 0, 0.16); overflow: hidden; border-radius: 94px">
                
                <div style="width: 100%; top: 60px; position: absolute; text-align: center; justify-content: center; display: flex;">
                    <div style="color: var(--accent-red-color); font-size: 110px; font-family: 'MiSans'; font-weight: 600; line-height: 120px; letter-spacing: 4px; text-align: center; background: #FFE897; padding: 20px 80px; border-radius: 80px;">
                        <span contenteditable="true">达人6月专属活动额外赠送(价值</span>
                        <span contenteditable="true" style="font-size: 130px; font-weight: 700; letter-spacing: 6px;">2327</span>
                        <span contenteditable="true">元)</span>
                    </div>
                </div>
                
                <div class="gift-card" style="left: 127px; top: 280px;">
                    <div class="upload-zone" data-id="gift1"><div class="upload-placeholder">上传图片</div></div>
                    <div contenteditable="true" data-gift-id="gift1" data-gift-field="name" style="width: 100%; top: 620px; position: absolute; text-align: center; color: #7F3335; font-size: 60px; font-family: 'MiSans'; font-weight: 500; line-height: 70px;">小灶课</div>
                    <div contenteditable="true" data-gift-id="gift1" data-gift-field="price" style="width: 100%; top: 720px; position: absolute; text-align: center; color: var(--accent-red-color); font-size: 80px; font-family: 'MiSans'; font-weight: 700; line-height: 88px;">价值1600元</div>
                </div>
                
                <div class="gift-card" style="left: 872px; top: 280px;">
                    <div class="upload-zone" data-id="gift2"><div class="upload-placeholder">上传图片</div></div>
                    <div contenteditable="true" data-gift-id="gift2" data-gift-field="name" style="width: 100%; top: 620px; position: absolute; text-align: center; color: #7F3335; font-size: 60px; font-family: 'MiSans'; font-weight: 500; line-height: 70px;">美菱立式落地塔扇</div>
                    <div contenteditable="true" data-gift-id="gift2" data-gift-field="price" style="width: 100%; top: 720px; position: absolute; text-align: center; color: var(--accent-red-color); font-size: 80px; font-family: 'MiSans'; font-weight: 700; line-height: 88px;">价值499元</div>
                </div>
                
                <div class="gift-card" style="left: 1617px; top: 280px;">
                    <div class="upload-zone" data-id="gift3"><div class="upload-placeholder">上传图片</div></div>
                    <div contenteditable="true" data-gift-id="gift3" data-gift-field="name" style="width: 100%; top: 620px; position: absolute; text-align: center; color: #7F3335; font-size: 56px; font-family: 'MiSans'; font-weight: 500; line-height: 70px;">迪士尼疯狂动物城水杯</div>
                    <div contenteditable="true" data-gift-id="gift3" data-gift-field="price" style="width: 100%; top: 720px; position: absolute; text-align: center; color: var(--accent-red-color); font-size: 80px; font-family: 'MiSans'; font-weight: 700; line-height: 88px;">价值129元</div>
                </div>
                
                <div class="gift-card" style="left: 2362px; top: 280px;">
                    <div class="upload-zone" data-id="gift4"><div class="upload-placeholder">上传图片</div></div>
                    <div contenteditable="true" data-gift-id="gift4" data-gift-field="name" style="width: 100%; top: 620px; position: absolute; text-align: center; color: #7F3335; font-size: 60px; font-family: 'MiSans'; font-weight: 500; line-height: 70px;">火花定制96策略挂图</div>
                    <div contenteditable="true" data-gift-id="gift4" data-gift-field="price" style="width: 100%; top: 720px; position: absolute; text-align: center; color: var(--accent-red-color); font-size: 80px; font-family: 'MiSans'; font-weight: 700; line-height: 88px;">价值99元</div>
                </div>
                
                <div id="rules-container" style="width: 2935px; height: 580px; left: 127px; top: 1250px; position: absolute; background: #FFF9EE; overflow: hidden; border-radius: 30px; outline: 4px #F5D7AC solid; outline-offset: -4px; padding: 45px 70px; display: flex; flex-direction: column; justify-content: space-between; box-sizing: border-box;">
                                <div style="display: flex; align-items: center; gap: 45px; width: 100%;">
                                    <img src="./liwu.svg" style="width: 100px; height: 100px; flex-shrink: 0; object-fit: contain;" alt="icon">
                                    <div contenteditable="true" style="flex: 1; color: #3C1416; font-size: 66px; font-family: 'MiSans'; font-weight: 300; line-height: 80px; word-wrap: break-word;">实物礼品&拓展课&火花币领取规则: 以上赠品仅限未注册过火花产品的新用户享受，老生/在读用户/换号下单均不享受</div>
                                </div>
                                <div style="display: flex; align-items: center; gap: 45px; width: 100%;">
                                    <img src="./liwu.svg" style="width: 100px; height: 100px; flex-shrink: 0; object-fit: contain;" alt="icon">
                                    <div contenteditable="true" style="flex: 1; color: #3C1416; font-size: 66px; font-family: 'MiSans'; font-weight: 300; line-height: 80px; word-wrap: break-word;">发货时间：6月1日-6月30日下单的用户, 实物礼品将于8月5日发出; 拓展课&火花币：将于8月5日充值完成;</div>
                                </div>
                                <div style="display: flex; align-items: center; gap: 45px; width: 100%;">
                                    <img src="./liwu.svg" style="width: 100px; height: 100px; flex-shrink: 0; object-fit: contain;" alt="icon">
                                    <div contenteditable="true" style="flex: 1; color: #3C1416; font-size: 66px; font-family: 'MiSans'; font-weight: 300; line-height: 80px; word-wrap: break-word;">拓展课查看方式：家长端APP-我的-点击拓展课, 有效期3年</div>
                                </div>
                            </div>
            </div>
        `
    },
    {
        id: 'poster_2',
        title: '📜 权益说明长图',
        width: 3508,
        height: 4961,
        colors: { bg: '#EB5B55', red: '#F94B44', yellow: '#FFE390' },
        html: `
            <div style="width: 3508px; height: 4961px; position: relative; background: var(--main-bg-color)">
              <div style="width: 3190px; height: 482px; left: 159px; top: 630px; position: absolute; background: white; border-radius: 137px"></div>
              
              <div style="width: 100%; top: 771.50px; position: absolute; display: flex; justify-content: center; align-items: center; gap: 0;">
                <div contenteditable="true" style="color: #2F3134; font-size: 190px; font-family: 'MiSans', 江城圆体, sans-serif; font-weight: 700; line-height: 205px; white-space: nowrap;">逻辑思维52课包</div>
                <div contenteditable="true" style="color: var(--accent-red-color); font-size: 190px; font-family: 'MiSans', 江城圆体, sans-serif; font-weight: 700; line-height: 205px; white-space: nowrap;">12节赠课</div>
                <div contenteditable="true" style="color: #2F3134; font-size: 190px; font-family: 'MiSans', 江城圆体, sans-serif; font-weight: 700; line-height: 205px; white-space: nowrap;">权益说明</div>
              </div>
              
              <div style="width: 3190px; height: 2907px; left: 159px; top: 1237px; position: absolute; background: linear-gradient(90deg, #FFF8F2 0%, white 11%, white 100%); box-shadow: 0px 10px 18px rgba(0, 0, 0, 0.10); border-radius: 136px"></div>
              
              <div contenteditable="true" data-poster2-module="1" data-poster2-role="title" data-autostack-group="poster2-benefits-copy" data-autostack-order="1" data-autostack-top="1439" data-autostack-bottom="3940" data-autostack-min-gap="72" data-autostack-gap="0" style="width: 3060px; left: 224px; top: 1439px; position: absolute; color: #2F3134; font-size: 150px; font-family: 'MiSans', 江城圆体, sans-serif; font-weight: 700; line-height: 168px; white-space: nowrap; word-wrap: normal; overflow-wrap: normal">(一)任务赠课(8节):</div>
              <div contenteditable="true" data-poster2-module="1" data-poster2-role="body" data-autostack-group="poster2-benefits-copy" data-autostack-order="2" data-autostack-gap="144" style="width: 3060px; left: 232px; top: 1751px; position: absolute; color: #2F3134; font-size: 120px; font-family: 'MiSans', 江城圆体, sans-serif; font-weight: 400; line-height: 154px; word-wrap: break-word">① 新手任务:报名后72小时内分享海报到指定位置赠送<br/>5000火花币(手动兑换1节课);</div>
              <div contenteditable="true" data-poster2-module="1" data-poster2-role="body" data-autostack-group="poster2-benefits-copy" data-autostack-order="3" data-autostack-gap="251" style="width: 3060px; left: 232px; top: 2310px; position: absolute; color: #2F3134; font-size: 120px; font-family: 'MiSans', 江城圆体, sans-serif; font-weight: 400; line-height: 154px; word-wrap: break-word">② 完成快乐伴读奖任务赠送20000火花币(手动兑换4节课);</div>
              <div contenteditable="true" data-poster2-module="1" data-poster2-role="body" data-autostack-group="poster2-benefits-copy" data-autostack-order="4" data-autostack-gap="178" style="width: 3060px; left: 232px; top: 2642px; position: absolute; color: #2F3134; font-size: 120px; font-family: 'MiSans', 江城圆体, sans-serif; font-weight: 400; line-height: 154px; word-wrap: break-word">③ 入学后360天完成分享任务可获得15000火花币(手<br/>动兑换3节课)【前3周连续每周分享1次,后续活动周<br/>期内分享21次】共24次。</div>
              
              <div contenteditable="true" data-poster2-module="2" data-poster2-role="title" data-autostack-group="poster2-benefits-copy" data-autostack-order="5" data-autostack-gap="180" style="width: 3060px; left: 224px; top: 3284px; position: absolute; color: #2F3134; font-size: 150px; font-family: 'MiSans', 江城圆体, sans-serif; font-weight: 700; line-height: 168px; white-space: nowrap; word-wrap: normal; overflow-wrap: normal">(二)达人专属赠送(4节):</div>
              <div contenteditable="true" data-poster2-module="2" data-poster2-role="body" data-autostack-group="poster2-benefits-copy" data-autostack-order="6" data-autostack-gap="135" style="width: 3060px; left: 232px; top: 3587px; position: absolute; color: #2F3134; font-size: 120px; font-family: 'MiSans', 江城圆体, sans-serif; font-weight: 400; line-height: 154px; word-wrap: break-word">下单即可获得20000火花币(手动兑换4课时)</div>
              <div contenteditable="true" data-poster2-module="3" data-poster2-role="title" data-poster2-extra-module="true" data-autostack-group="poster2-benefits-copy" data-autostack-order="7" data-autostack-gap="120" style="display: none; width: 3060px; left: 224px; top: 3508px; position: absolute; color: #2F3134; font-size: 150px; font-family: 'MiSans', 江城圆体, sans-serif; font-weight: 700; line-height: 168px; white-space: nowrap; word-wrap: normal; overflow-wrap: normal">神奇麻麻专属赠课(4节):</div>
              <div contenteditable="true" data-poster2-module="3" data-poster2-role="body" data-poster2-extra-module="true" data-autostack-group="poster2-benefits-copy" data-autostack-order="8" data-autostack-gap="90" style="display: none; width: 3060px; left: 232px; top: 3688px; position: absolute; color: #2F3134; font-size: 108px; font-family: 'MiSans', 江城圆体, sans-serif; font-weight: 400; line-height: 136px; word-wrap: break-word">下单即可获得20000火花币(手动兑换4课时)</div>
              
              <div contenteditable="true" style="width: 3030px; left: 239px; top: 4265px; max-height: 520px; overflow: hidden; position: absolute; text-align: center; color: white; font-size: 96px; font-family: 'MiSans', 江城圆体, sans-serif; font-weight: 400; line-height: 124px; word-wrap: break-word">以上赠课活动仅限未注册过火花产品的新用户享受:<br/>老生/在读用户/换号下单均不享受<br/>8节任务赠课需完成对应任务方可领取,未完成任务无法获取课时<br/>活动时间:2026年6月1日-6月30日</div>
              
            <div id="xiaozhuma-badge" style="display: none; height: 350px; padding: 0 120px; left: 50%; transform: translateX(-50%); top: 0px; position: absolute; background: var(--accent-yellow-text); border-bottom-right-radius: 63px; border-bottom-left-radius: 63px; outline: 3px white solid; outline-offset: -3px; justify-content: center; align-items: center; gap: 10px;">
                <div contenteditable="true" style="text-align: center; justify-content: center; display: flex; flex-direction: column; color: #750701; font-size: 170px; font-family: 'MiSans', MiSans VF, sans-serif; font-weight: 630; line-height: 160px; white-space: nowrap;">小朱妈专属</div>
            </div>
            </div>
        `
    },
    {
        id: 'poster_3',
        title: '🎁 福利活动横版',
        width: 2480,
        height: 1754,
        colors: { bg: '#D64245', red: '#D92D30', yellow: '#F4D9BC' },
        html: `
            <div style="width: 2480px; height: 1754px; position: relative; background: white; overflow: hidden">
              <div style="width: 2480px; height: 1754px; left: 0px; top: 0px; position: absolute; background: var(--main-bg-color)"></div>
              <div contenteditable="true" style="width: 1656px; left: 412px; top: 70px; position: absolute; text-align: center; color: white; font-size: 120px; font-family: MiSans; font-weight: 700; word-wrap: break-word">火花新思维</div>
              <div style="width: 1168px; height: 1280px; left: 52px; top: 292px; position: absolute; background: white; border-radius: 70px"></div>
              <div style="width: 1168px; height: 1280px; left: 1260px; top: 292px; position: absolute; background: white; border-radius: 70px"></div>
              <div style="width: 1060px; height: 1028px; left: 101px; top: 339px; position: absolute; background: #FFF6E1; border-radius: 34px"></div>
              <div class="poster3-activity-badge-bg" style="width: 360px; height: 78px; left: 775px; top: 339px; position: absolute; background: #E98B4A; border-radius: 0 0 0 18px"></div>
              <div contenteditable="true" class="poster3-activity-badge-text" style="width: 360px; height: 78px; left: 775px; top: 339px; position: absolute; text-align: center; color: white; font-size: 42px; font-family: MiSans; font-weight: 500; line-height: 78px; white-space: nowrap; word-wrap: normal">6月重磅福利活动</div>
              <div style="width: 61.28px; height: 59.81px; left: 70px; top: 880.33px; position: absolute; background: white; border-radius: 50%"></div>
              <div style="width: 61.28px; height: 59.81px; left: 1130.72px; top: 880.33px; position: absolute; background: white; border-radius: 50%"></div>
              <div style="width: 940px; height: 0; left: 160px; top: 910px; position: absolute; border-top: 7px dashed #F1D9B6"></div>
              <div style="width: 690px; left: 285px; top: 448px; position: absolute; justify-content: center; align-items: center; gap: 24px; display: inline-flex">
                <div contenteditable="true" style="text-align: center; color: var(--accent-red-color); -webkit-text-stroke: 3px white; paint-order: stroke fill; font-size: 54px; font-family: MiSans; font-weight: 700; white-space: nowrap; word-wrap: normal">首发立减300元</div>
                <div style="width: 252px; padding: 10px; background: #F4D9BC; border-radius: 48px; justify-content: center; align-items: center; gap: 10px; display: flex">
                  <div contenteditable="true" style="text-align: center; color: rgba(81, 19, 21, 0.70); font-size: 30px; font-family: MiSans; font-weight: 400; text-decoration: line-through; word-wrap: break-word">日常价：6130元</div>
                </div>
              </div>
              <div style="left: 308px; top: 508px; position: absolute; text-align: center"><span contenteditable="true" style="color: var(--accent-red-color); -webkit-text-stroke: 7px white; paint-order: stroke fill; font-size: 200px; font-family: MiSans; font-weight: 700; word-wrap: break-word">5830</span><span contenteditable="true" style="color: var(--accent-red-color); -webkit-text-stroke: 5px white; paint-order: stroke fill; font-size: 120px; font-family: MiSans; font-weight: 700; word-wrap: break-word">元</span></div>
              <div contenteditable="true" style="left: 420px; top: 750px; position: absolute; text-align: center; color: #511315; font-size: 80px; font-family: MiSans; font-weight: 700; word-wrap: break-word">到手52节课</div>
              <div contenteditable="true" style="left: 210px; top: 953px; position: absolute; color: var(--accent-red-color); -webkit-text-stroke: 3px white; paint-order: stroke fill; font-size: 100px; font-family: MiSans; font-weight: 700; word-wrap: break-word">64节课</div>
              <div contenteditable="true" style="left: 210px; top: 1108px; position: absolute; color: #511315; font-size: 44px; font-family: MiSans; font-weight: 300; line-height: 68px; word-wrap: break-word">52节正价课+1节新手任务+4节伴读奖任<br/>周分享任务做完最高可获得3节<br/>达人专属2W火花币(可手动兑换4节)</div>
              <div contenteditable="true" style="left: 218px; top: 1392px; position: absolute; text-align: center; color: #511315; font-size: 39px; font-family: MiSans; font-weight: 400; word-wrap: break-word">温馨提示:8节 任务赠课需参加打卡活动,若不参加<br/>无法直接获得对应赠课</div>
              <div contenteditable="true" style="width: 1170px; height: 84px; left: 1258px; top: 334px; position: absolute; text-align: center; justify-content: center; display: flex; flex-direction: column; color: #D5494C; font-size: 58px; font-family: MiSans; font-weight: 700; line-height: 160px; word-wrap: break-word">小朱妈6月专属活动额外赠送(价值2327元)</div>

              <div class="poster3-gifts-layer">
                <div class="poster3-gift-card" data-poster3-gift-card data-gift-id="gift1" style="left: 1318px; top: 472px;">
                  <div class="upload-zone poster3-upload-zone" data-id="gift1" style="width: 190.68px; height: 219px; left: 12.46px; top: 13px; border-radius: 10px;"><div class="upload-placeholder">上传图片</div></div>
                  <div class="poster3-gift-border"></div>
                  <div contenteditable="true" data-gift-id="gift1" data-gift-field="name" class="poster3-gift-name">小灶课</div>
                  <div contenteditable="true" data-gift-id="gift1" data-gift-field="price" class="poster3-gift-price">价值1600元</div>
                </div>
                <div class="poster3-gift-card" data-poster3-gift-card data-gift-id="gift2" style="left: 1856.5px; top: 472px;">
                  <div class="upload-zone poster3-upload-zone" data-id="gift2" style="width: 190.68px; height: 219px; left: 12.46px; top: 13px; border-radius: 10px;"><div class="upload-placeholder">上传图片</div></div>
                  <div class="poster3-gift-border"></div>
                  <div contenteditable="true" data-gift-id="gift2" data-gift-field="name" class="poster3-gift-name small">美菱立式落地塔扇</div>
                  <div contenteditable="true" data-gift-id="gift2" data-gift-field="price" class="poster3-gift-price">价值499元</div>
                </div>
                <div class="poster3-gift-card" data-poster3-gift-card data-gift-id="gift3" style="left: 1318px; top: 737px;">
                  <div class="upload-zone poster3-upload-zone" data-id="gift3" style="width: 190.68px; height: 219px; left: 12.46px; top: 13px; border-radius: 10px;"><div class="upload-placeholder">上传图片</div></div>
                  <div class="poster3-gift-border"></div>
                  <div contenteditable="true" data-gift-id="gift3" data-gift-field="name" class="poster3-gift-name small">迪士尼疯狂动物城水杯</div>
                  <div contenteditable="true" data-gift-id="gift3" data-gift-field="price" class="poster3-gift-price">价值129元</div>
                </div>
                <div class="poster3-gift-card" data-poster3-gift-card data-gift-id="gift4" style="left: 1856.5px; top: 737px;">
                  <div class="upload-zone poster3-upload-zone" data-id="gift4" style="width: 190.68px; height: 219px; left: 12.46px; top: 13px; border-radius: 10px;"><div class="upload-placeholder">上传图片</div></div>
                  <div class="poster3-gift-border"></div>
                  <div contenteditable="true" data-gift-id="gift4" data-gift-field="name" class="poster3-gift-name small">火花定制96策略挂图</div>
                  <div contenteditable="true" data-gift-id="gift4" data-gift-field="price" class="poster3-gift-price">价值99元</div>
                </div>
              </div>

              <div style="width: 1054px; height: 483px; left: 1318px; top: 1013px; position: absolute; background: #FFFAF0; border-radius: 16px; outline: 2px #EFDCBE solid; outline-offset: -1px"></div>
              <img class="poster3-rule-icon" style="left: 1373px; top: 1077.24px;" src="./liwu.svg" alt="icon">
              <img class="poster3-rule-icon" style="left: 1373px; top: 1237.26px;" src="./liwu.svg" alt="icon">
              <img class="poster3-rule-icon" style="left: 1373px; top: 1387.69px;" src="./liwu.svg" alt="icon">
              <div contenteditable="true" style="width: 811px; height: 108.47px; left: 1443px; top: 1050px; position: absolute; justify-content: center; display: flex; flex-direction: column; color: #511315; font-size: 36px; font-family: 'MiSans'; font-weight: 300; word-wrap: break-word">以上赠品仅限未注册过火花产品的新用户享受,<br/>老生/在读用户/换号下单均不享受</div>
              <div contenteditable="true" style="width: 659px; height: 108.47px; left: 1443px; top: 1203.50px; position: absolute; justify-content: center; display: flex; flex-direction: column; color: #511315; font-size: 36px; font-family: MiSans; font-weight: 300; word-wrap: break-word">实物礼品将于8月5日发出;<br/>拓展课&火花币:将于8月5日充值完成;</div>
              <div contenteditable="true" style="width: 874px; height: 102.33px; left: 1443px; top: 1356.99px; position: absolute; justify-content: center; display: flex; flex-direction: column; color: #511315; font-size: 36px; font-family: MiSans; font-weight: 300; word-wrap: break-word">拓展课查看方式：家长端APP-我的-点击拓展课，有效期3年</div>
              <div class="poster3-best-badge" style="width: 187px; height: 70px; left: 573px; top: 985px; position: absolute; background: linear-gradient(90deg, #F04042 0%, #E18949 100%); border-radius: 10px">
                <div style="width: 48px; height: 16px; left: -1.69px; top: 13px; position: absolute; transform: rotate(45deg); transform-origin: top left; background: #F04042; border-radius: 5px"></div>
                <div contenteditable="true" class="poster3-best-badge-text" style="left: 17.50px; top: 10px; position: absolute; text-align: center; justify-content: center; display: flex; flex-direction: column; color: white; font-size: 38px; font-family: 'MiSans'; font-weight: 400; white-space: nowrap; word-wrap: normal">最高到手</div>
              </div>
            </div>
        `
    },
    {
        id: 'poster_4',
        title: '🧧 618专属福利横版',
        width: 4961,
        height: 3471,
        colors: { bg: '#EB5B55', red: '#D7373C', yellow: '#FCEF89' },
        html: `
            <div style="width: 4961px; height: 3471px; position: relative; background: white; overflow: hidden">
              <div style="width: 4961px; height: 3471.25px; left: 0px; top: 0px; position: absolute; overflow: hidden">
                <div style="width: 4961px; height: 3471.25px; left: 0px; top: 0px; position: absolute; background: var(--main-bg-color)"></div>
                <div contenteditable="true" style="width: 4961px; left: 0px; top: 58px; position: absolute; text-align: center; color: white; font-size: 208.32px; font-family: MiSans; font-weight: 600; word-wrap: break-word">火花中文素养*神奇麻麻618月专属福利</div>
                <div style="width: 4463px; height: 3001px; left: 249px; top: 359px; position: absolute; background: #FFFBE8; border-radius: 96px"></div>

                <div style="width: 1468px; height: 887px; left: 344px; top: 468px; position: absolute; background: #F9A931; border-radius: 50px"></div>
                <div style="width: 1468px; height: 887px; left: 344px; top: 443.62px; position: absolute; background: #F3BC50; border-radius: 50px"></div>
                <div style="width: 1468px; height: 887px; left: 344px; top: 443.62px; position: absolute; background: var(--accent-yellow-text); border-radius: 50px"></div>
                <div style="width: 469px; height: 174px; left: 344px; top: 443.62px; position: absolute; background: #F9A931; border-top-left-radius: 50px; border-bottom-right-radius: 50px"></div>
                <div contenteditable="true" style="left: 433.60px; top: 465.10px; position: absolute; text-align: center; color: white; font-size: 96.89px; font-family: MiSans; font-weight: 600; word-wrap: break-word">日常价</div>
                <div contenteditable="true" style="left: 469.94px; top: 692.80px; position: absolute; color: #F98D34; font-size: 232.55px; font-family: MiSans; font-weight: 600; word-wrap: break-word">8180元</div>
                <div contenteditable="true" style="left: 482.05px; top: 1011px; position: absolute; color: #F98D34; font-size: 106.58px; font-family: MiSans; font-weight: 500; word-wrap: break-word">到手72节课</div>

                <div style="width: 2703px; height: 883px; left: 1918px; top: 470px; position: absolute; background: var(--accent-red-shadow); border-radius: 50px"></div>
                <div style="width: 2703px; height: 883px; left: 1918px; top: 450px; position: absolute; background: var(--accent-red-color); border-radius: 50px"></div>
                <div style="padding-left: 61px; padding-right: 61px; padding-top: 23px; padding-bottom: 23px; left: 1919px; top: 444px; position: absolute; background: var(--accent-red-shadow); border-top-left-radius: 50px; border-bottom-right-radius: 50px; justify-content: flex-start; align-items: center; gap: 10px; display: inline-flex">
                  <div contenteditable="true" style="color: white; font-size: 96.89px; font-family: MiSans; font-weight: 600; word-wrap: break-word">神奇麻麻专属直播间</div>
                </div>
                <div style="left: 2000.87px; top: 629px; position: absolute"><span contenteditable="true" style="color: #FCEF89; font-size: 198.63px; font-family: MiSans; font-weight: 600; word-wrap: break-word">96节课</span><span contenteditable="true" style="color: white; font-size: 198.63px; font-family: MiSans; font-weight: 600; word-wrap: break-word"> 最高到手</span></div>
                <div contenteditable="true" style="width: 2301px; left: 2013px; top: 888.25px; position: absolute; color: white; font-size: 96.89px; font-family: MiSans; font-weight: 300; word-wrap: break-word">72节正价课+9节任务赠课+神奇关单专属2万火花币(可兑换4节)+神奇专属5.5万火花币(可手动兑换11节课)</div>
                <div contenteditable="true" style="left: 2000.87px; top: 1228.14px; position: absolute; color: #FFE98F; font-size: 67.83px; font-family: MiSans; font-weight: 400; word-wrap: break-word">温馨提示：9节 任务赠k需参加打卡活动,若不参加无法直接获得对应赠k</div>

                <div style="width: 4278px; height: 1454px; left: 344px; top: 1413px; position: absolute; background: var(--accent-red-color); border-radius: 40px; border: 6px #FFE7BE solid; box-sizing: border-box"></div>
                <div style="width: 4278px; height: 1202px; left: 344px; top: 1665px; position: absolute; background: #FFFBE8; border-radius: 40px; border: 6px #FFE7BE solid"></div>
                <div style="width: 4278px; height: 251.85px; left: 344px; top: 1413px; position: absolute; justify-content: center; align-items: center; gap: 85px; display: inline-flex">
                  <div contenteditable="true" style="text-align: center; color: white; font-size: 150.19px; font-family: MiSans; font-weight: 600; word-wrap: break-word">神奇麻麻618专属活动额外赠送</div>
                  <div style="height: 252px; padding: 10px; background: var(--accent-yellow-text); border-radius: 137px; justify-content: center; align-items: center; gap: 10px; display: flex">
                    <div contenteditable="true" style="text-align: center; color: #D7373C; font-size: 150.19px; font-family: MiSans; font-weight: 600; word-wrap: break-word">（价值1908元）</div>
                  </div>
                </div>

                <div class="poster4-gift-card" data-poster4-gift-card data-gift-id="gift1" style="left: 459px; top: 1717px;">
                  <div class="upload-zone poster4-upload-zone" data-id="gift1"><div class="upload-placeholder">上传图片</div></div>
                  <div class="poster4-gift-copy">
                    <div contenteditable="true" data-gift-id="gift1" data-gift-field="name" class="poster4-gift-name">美菱立式落地塔扇</div>
                    <div contenteditable="true" data-gift-id="gift1" data-gift-field="price" class="poster4-gift-price">价值499元</div>
                  </div>
                </div>
                <div class="poster4-gift-card" data-poster4-gift-card data-gift-id="gift2" style="left: 1478.45px; top: 1717px;">
                  <div class="upload-zone poster4-upload-zone" data-id="gift2"><div class="upload-placeholder">上传图片</div></div>
                  <div class="poster4-gift-copy">
                    <div contenteditable="true" data-gift-id="gift2" data-gift-field="name" class="poster4-gift-name">迪士尼疯狂动物城<br/>儿童水杯</div>
                    <div contenteditable="true" data-gift-id="gift2" data-gift-field="price" class="poster4-gift-price">价值129元</div>
                  </div>
                </div>
                <div class="poster4-gift-card" data-poster4-gift-card data-gift-id="gift3" style="left: 2497.91px; top: 1717px;">
                  <div class="upload-zone poster4-upload-zone" data-id="gift3"><div class="upload-placeholder">上传图片</div></div>
                  <div class="poster4-gift-copy">
                    <div contenteditable="true" data-gift-id="gift3" data-gift-field="name" class="poster4-gift-name">神奇专属<br/>三次课学习写作文+6节阅</div>
                    <div contenteditable="true" data-gift-id="gift3" data-gift-field="price" class="poster4-gift-price">价值280元</div>
                  </div>
                </div>
                <div class="poster4-gift-card" data-poster4-gift-card data-gift-id="gift4" style="left: 3517.36px; top: 1717px;">
                  <div class="upload-zone poster4-upload-zone" data-id="gift4"><div class="upload-placeholder">上传图片</div></div>
                  <div class="poster4-gift-copy">
                    <div contenteditable="true" data-gift-id="gift4" data-gift-field="name" class="poster4-gift-name">168节拓展K(虚拟品)</div>
                    <div contenteditable="true" data-gift-id="gift4" data-gift-field="price" class="poster4-gift-price">价值1000元</div>
                  </div>
                </div>

                <div style="width: 4278px; height: 353px; left: 344px; top: 2912px; position: absolute; background: white; outline: 4.84px #F4D6B0 solid; outline-offset: -2.42px"></div>
                <img src="./liwu.svg" style="width: 132px; height: 151px; left: 441px; top: 3007px; position: absolute; object-fit: contain;" alt="icon">
                <div contenteditable="true" style="left: 680px; top: 2966px; position: absolute; color: #181412; font-size: 101.74px; font-family: MiSans; font-weight: 400; word-wrap: break-word">实物礼品&拓展课&火花币领取规则:<br/>以上赠品仅限未注册过火花产品的新用户享受，老生/在读用户/换号下单均不享受</div>
              </div>
            </div>
        `
    },
    { id: 'poster_5', title: '⬜ 海报5', width: 3508, height: 3800, colors: { bg: '#FD7E14', red: '#E20014', yellow: '#FBF2A5' }, html: `<div style="font-size:150px; color:#fff; text-align:center; padding-top:400px;">预留海报5</div>` },
    { id: 'poster_6', title: '⬜ 海报6', width: 3508, height: 3800, colors: { bg: '#20C997', red: '#E20014', yellow: '#FBF2A5' }, html: `<div style="font-size:150px; color:#fff; text-align:center; padding-top:400px;">预留海报6</div>` },
    { id: 'poster_7', title: '⬜ 海报7', width: 3508, height: 3800, colors: { bg: '#000000', red: '#E20014', yellow: '#FBF2A5' }, html: `<div style="font-size:150px; color:#fff; text-align:center; padding-top:400px;">预留海报7</div>` }
];


// ==========================================
// 2. 核心状态与初始化引擎
// ==========================================
let currentTemplateId = posterTemplates[0].id;
let currentTemplateConfig = posterTemplates[0];
let poster3GiftLayout = 4;
let poster2ModuleCount = 2;
let isApplyingSharedGiftData = false;
const POSTER2_LAYOUT = {
    startTop: 1439,
    bottomLimit: 4040,
    width: 3060,
    titleLeft: 224,
    bodyLeft: 232
};

const WORKSPACE_STORAGE_KEY = 'poster_global_workspace_pro_max';
const SHARED_GIFT_STORAGE_KEY = 'poster_shared_gifts_pro_max';
const IMAGE_LAYOUT_VERSION = 'upload-zone-contain-v3';
const EXPORT_IMAGE_MAX_SIDE = 2400;
const LIWU_ICON_DATA_URL = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(`<svg width="37" height="42" viewBox="0 0 37 42" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5.18299 5.372C5.18299 2.40684 7.53502 0 10.4326 0H11.1083C14.0709 0 16.7057 1.44063 18.3764 3.6739C19.2301 2.5307 20.33 1.60446 21.5906 0.96725C22.8512 0.330039 24.2385 -0.000960561 25.6445 0H26.3201C29.2178 0 31.5698 2.40684 31.5698 5.372C31.5698 6.93991 31.1344 8.40369 30.3853 9.64471H30.6765C31.5132 9.64471 32.2171 9.64472 32.791 9.68522C33.3875 9.7315 33.967 9.82696 34.5155 10.0873C35.143 10.3824 35.7 10.825 36.107 11.4007C36.4887 11.9445 36.6328 12.5318 36.695 13.0959C36.7516 13.605 36.7516 14.2125 36.7516 14.8721V15.0225C36.7516 15.6821 36.7516 16.2925 36.695 16.7987C36.6474 17.4071 36.4436 17.9919 36.1042 18.4939C35.7 19.0725 35.143 19.5122 34.5183 19.8072C33.967 20.0676 33.3875 20.1631 32.7938 20.2093C32.2171 20.2498 31.5161 20.2499 30.6765 20.2499H6.07914C5.23953 20.2499 4.53845 20.2498 3.96458 20.2093C3.37059 20.1842 2.78613 20.0479 2.24014 19.8072C1.60916 19.5163 1.06202 19.064 0.651388 18.4939C0.310868 17.9923 0.106055 17.4075 0.0577272 16.7987C0.00911235 16.2061 -0.00881658 15.6113 0.00401529 15.0167V14.8779C0.00401529 14.2183 0.00401524 13.605 0.0605543 13.0959C0.122747 12.5318 0.266922 11.9445 0.651388 11.4007C1.05564 10.825 1.61255 10.3824 2.23731 10.0873C2.78856 9.82696 3.36809 9.7315 3.96175 9.68522C4.53845 9.64472 5.23953 9.64471 6.07914 9.64471H6.37031C5.59361 8.36148 5.18331 6.88144 5.18582 5.372H5.18299ZM11.1083 3.85904H10.4326C10.0408 3.85981 9.66513 4.01945 9.38802 4.30302C9.11091 4.58659 8.9549 4.97097 8.95415 5.372C8.95415 7.73255 10.8199 9.64471 13.1267 9.64471H16.4908V9.36411C16.4893 7.90455 15.922 6.5052 14.9135 5.47313C13.9049 4.44106 12.5374 3.86058 11.1111 3.85904H11.1083ZM23.626 9.64471C25.93 9.64471 27.7986 7.73255 27.7986 5.372C27.7979 4.97047 27.6415 4.58565 27.3638 4.302C27.086 4.01835 26.7097 3.85904 26.3173 3.85904H25.6445C24.2177 3.85981 22.8495 4.43996 21.8403 5.47211C20.8311 6.50426 20.2635 7.90405 20.262 9.36411V9.64182H23.626V9.64471ZM2.89882 22.5063C3.21543 22.5612 3.51509 22.593 3.78931 22.6133C4.45081 22.6625 5.2254 22.6625 6.01129 22.6625H15.736C16.0922 22.6625 16.2731 22.6625 16.3806 22.7753C16.4936 22.8881 16.4936 23.0704 16.4936 23.432V41.356C16.4936 41.4167 16.4456 41.4659 16.3862 41.4659C13.367 41.4659 10.9585 41.4659 9.0644 41.2055C7.1138 40.9365 5.50244 40.3666 4.23031 39.0649C2.95818 37.7631 2.40127 36.1142 2.13836 34.1181C1.88394 32.1828 1.88394 29.7152 1.88394 26.6257V23.3191C1.88394 22.8447 1.88394 22.6104 2.01963 22.4947C2.1525 22.379 2.40127 22.4195 2.89599 22.5063H2.89882ZM21.0139 22.6625C20.6606 22.6625 20.4825 22.6625 20.3722 22.7753C20.2591 22.8881 20.2591 23.0704 20.2591 23.432V41.356C20.2591 41.4167 20.3072 41.4659 20.3666 41.4659C23.3857 41.4659 25.7943 41.4659 27.6884 41.2055C29.639 40.9365 31.2503 40.3666 32.5225 39.0649C33.7946 37.7631 34.3487 36.1142 34.6144 34.1181C34.8688 32.1828 34.8688 29.7152 34.8688 26.6257V23.3191C34.8688 22.8447 34.8688 22.6104 34.7331 22.4947C34.6003 22.379 34.3515 22.4195 33.8568 22.5063C33.5373 22.5612 33.2349 22.593 32.9635 22.6133C32.302 22.6625 31.5274 22.6625 30.7415 22.6625H21.0168H21.0139Z" fill="#D92D30"/></svg>`)}`;
const sharedGiftData = loadSharedGiftData();
let posterWorkspaceStates = loadWorkspaceStates();

const navContainer = document.getElementById('poster-nav');
const transformLayer = document.getElementById('poster-transform-layer');
const posterContent = document.getElementById('poster-content');
const posterContentWrapper = document.getElementById('poster-content-wrapper');
const previewContainer = document.getElementById('preview-container');
const zoomDisplay = document.getElementById('zoom-display');

window.toggleBadge = function() {
    const badge = document.getElementById('xiaozhuma-badge');
    if (badge) {
        badge.style.display = (badge.style.display === 'none') ? 'inline-flex' : 'none';
        pushHistory(); 
    }
};

function initNav() {
    navContainer.innerHTML = '';
    posterTemplates.forEach((tpl, index) => {
        const btn = document.createElement('button');
        btn.className = `nav-btn ${tpl.id === currentTemplateId ? 'active' : ''}`;
        btn.innerText = index + 1;
        btn.title = tpl.title;
        btn.onclick = () => {
            loadTemplate(tpl.id);
        };
        navContainer.appendChild(btn);
    });
}

function getRenderableSavedState(templateId) {
    const savedState = posterWorkspaceStates[templateId];
    if (!savedState || typeof savedState.html !== 'string' || !savedState.html.trim()) return null;

    const requiredMarkers = {
        poster_1: 'gift-card',
        poster_2: 'data-poster2-module',
        poster_3: 'data-poster3-gift-card',
        poster_4: 'data-poster4-gift-card'
    };
    const requiredMarker = requiredMarkers[templateId];
    if (requiredMarker && !savedState.html.includes(requiredMarker)) {
        delete posterWorkspaceStates[templateId];
        saveWorkspaceStates();
        return null;
    }

    return savedState;
}

function loadTemplate(templateId, options = {}) {
    if (!options.skipPersist) persistCurrentWorkspaceState();

    currentTemplateId = templateId;
    currentTemplateConfig = posterTemplates.find(t => t.id === templateId);
    const savedState = getRenderableSavedState(templateId);
    if (savedState?.poster3GiftLayout) poster3GiftLayout = savedState.poster3GiftLayout;
    if (savedState?.poster2ModuleCount) poster2ModuleCount = Number(savedState.poster2ModuleCount) === 3 ? 3 : 2;

    document.getElementById('current-poster-title').innerText = currentTemplateConfig.title.replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]|[\u2600-\u27FF]|\s/g, ''); 
    initNav(); 

    transformLayer.style.width = currentTemplateConfig.width + 'px';
    transformLayer.style.height = currentTemplateConfig.height + 'px';
    posterContentWrapper.style.width = currentTemplateConfig.width + 'px';
    posterContentWrapper.style.height = currentTemplateConfig.height + 'px';
    posterContent.style.width = currentTemplateConfig.width + 'px';
    posterContent.style.height = currentTemplateConfig.height + 'px';
    posterContent.innerHTML = savedState?.html || currentTemplateConfig.html;
    if (!options.skipSharedGifts) {
        syncSharedGiftDataFromPoster({ initializeOnly: true });
        applySharedGiftDataToPoster();
    }
    updatePoster3LayoutControls();
    applyPoster3GiftLayout(false);
    updatePoster2ModuleControls();
    applyPoster2ModuleLayout(false);

    let toggleBtn = document.getElementById('toggle-badge-btn');
    const toolbar = document.querySelector('.floating-toolbar');
    if (templateId === 'poster_2') {
        if (!toggleBtn) {
            toggleBtn = document.createElement('div');
            toggleBtn.id = 'toggle-badge-btn';
            toggleBtn.innerHTML = `<span class="kbd reset-btn" onclick="window.toggleBadge()" style="color: #F94B44 !important; font-weight: 700;">🏷️ 显/隐【顶部角标】</span>`;
            toolbar.appendChild(toggleBtn);
        }
        toggleBtn.style.display = 'block';
    } else {
        if (toggleBtn) toggleBtn.style.display = 'none';
    }

    const colors = savedState?.colors || currentTemplateConfig.colors;
    document.getElementById('color-bg').value = colors.bg;
    document.getElementById('color-accent-red').value = colors.red;
    document.getElementById('color-accent-yellow').value = colors.yellow;
    document.getElementById('hex-bg').innerText = colors.bg.toUpperCase();
    document.getElementById('hex-accent-red').innerText = colors.red.toUpperCase();
    document.getElementById('hex-accent-yellow').innerText = colors.yellow.toUpperCase();
    posterContentWrapper.style.setProperty('--main-bg-color', colors.bg);
    posterContentWrapper.style.setProperty('--accent-red-color', colors.red);
    posterContentWrapper.style.setProperty('--accent-yellow-text', colors.yellow);
    updateDerivedColorVariables();
    applyPoster4ShadowColor(posterContent);

    if(activeTextElement) activeTextElement.classList.remove('is-active');
    activeTextElement = null;
    document.getElementById('text-empty-state').style.display = 'block';
    document.getElementById('text-active-state').style.display = 'none';

    historyStack.length = 0;
    historyIndex = -1;

    setTimeout(() => { autoFitPoster(); applyAutoLayoutRules(); pushHistory(); }, 50);
}

function loadSharedGiftData() {
    const defaults = {
        gift1: { name: '小灶课', price: '价值1600元', image: null },
        gift2: { name: '美菱立式落地塔扇', price: '价值499元', image: null },
        gift3: { name: '迪士尼疯狂动物城水杯', price: '价值129元', image: null },
        gift4: { name: '火花定制96策略挂图', price: '价值99元', image: null }
    };

    try {
        const saved = JSON.parse(localStorage.getItem(SHARED_GIFT_STORAGE_KEY) || '{}');
        return { ...defaults, ...saved };
    } catch (e) {
        return defaults;
    }
}

function loadWorkspaceStates() {
    try {
        const saved = JSON.parse(localStorage.getItem(WORKSPACE_STORAGE_KEY) || '{}');
        return saved && typeof saved === 'object' ? saved : {};
    } catch (e) {
        return {};
    }
}

function saveWorkspaceStates() {
    try {
        localStorage.setItem(WORKSPACE_STORAGE_KEY, JSON.stringify(posterWorkspaceStates));
    } catch (e) {
        console.warn('全局工作区保存失败，可能是图片数据超过浏览器本地存储限制。', e);
    }
}

function persistCurrentWorkspaceState() {
    if (!currentTemplateId || !posterContent || !posterContent.innerHTML.trim()) return;
    posterWorkspaceStates[currentTemplateId] = captureState();
    saveWorkspaceStates();
}

function saveSharedGiftData() {
    try {
        localStorage.setItem(SHARED_GIFT_STORAGE_KEY, JSON.stringify(sharedGiftData));
    } catch (e) {
        console.warn('奖品共享数据保存失败，可能是图片数据超过浏览器本地存储限制。', e);
    }
}

function syncSharedGiftDataFromPoster(options = {}) {
    if (isApplyingSharedGiftData) return;

    document.querySelectorAll('#poster-content [data-gift-id][data-gift-field]').forEach(node => {
        const giftId = node.dataset.giftId;
        const field = node.dataset.giftField;
        if (!sharedGiftData[giftId]) sharedGiftData[giftId] = {};
        if (options.initializeOnly && sharedGiftData[giftId][field]) return;
        sharedGiftData[giftId][field] = node.innerHTML;
    });

    if (options.initializeOnly) {
        saveSharedGiftData();
        return;
    }

    document.querySelectorAll('#poster-content .upload-zone[data-id]').forEach(zone => {
        const giftId = zone.dataset.id;
        if (!sharedGiftData[giftId]) return;
        const img = zone.querySelector('.uploaded-img');
        if (img) {
            if (!sharedGiftData[giftId].image || typeof sharedGiftData[giftId].image !== 'object') sharedGiftData[giftId].image = {};
            const imageChanged = sharedGiftData[giftId].image.src && sharedGiftData[giftId].image.src !== img.src;
            sharedGiftData[giftId].image.src = img.src;
            const shouldResetLayouts = imageChanged || options.resetImageLayoutsFor === giftId;
            sharedGiftData[giftId].imageLayouts = shouldResetLayouts ? {} : (sharedGiftData[giftId].imageLayouts || {});
            const shouldSaveLayout = options.imageLayoutAdjusted || img.dataset.layoutAdjusted === 'true';
            if (shouldSaveLayout) {
                sharedGiftData[giftId].imageLayouts[currentTemplateId] = {
                    x: img.dataset.x || '0',
                    y: img.dataset.y || '0',
                    scale: img.dataset.scale || '1',
                    version: IMAGE_LAYOUT_VERSION,
                    adjusted: true
                };
            }
        }
    });

    saveSharedGiftData();
}

function applySharedGiftDataToPoster() {
    isApplyingSharedGiftData = true;
    document.querySelectorAll('#poster-content [data-gift-id][data-gift-field]').forEach(node => {
        const data = sharedGiftData[node.dataset.giftId];
        const value = data ? data[node.dataset.giftField] : '';
        if (value) node.innerHTML = value;
    });

    document.querySelectorAll('#poster-content .upload-zone[data-id]').forEach(zone => {
        const data = sharedGiftData[zone.dataset.id];
        if (data?.image?.src) {
            setZoneImageFromSharedData(zone, data);
        }
    });
    isApplyingSharedGiftData = false;
}

function setZoneImageFromSharedData(zone, giftData) {
    const oldImg = zone.querySelector('.uploaded-img');
    if (oldImg) oldImg.remove();

    const img = document.createElement('img');
    const imageData = giftData.image || {};
    const storedLayoutData = giftData.imageLayouts?.[currentTemplateId];
    const layoutData = storedLayoutData?.version === IMAGE_LAYOUT_VERSION && storedLayoutData.adjusted === true ? storedLayoutData : null;
    img.className = 'uploaded-img';
    img.dataset.x = layoutData?.x || '0';
    img.dataset.y = layoutData?.y || '0';
    img.dataset.scale = layoutData?.scale || '1';
    img.dataset.layoutAdjusted = layoutData ? 'true' : 'false';
    img.onload = () => {
        img.style.width = `${img.naturalWidth}px`;
        img.style.height = `${img.naturalHeight}px`;
        if (!layoutData) {
            centerImageInZone(img, zone, getInitialImageScale(img, zone));
        }
        renderImgTransform(img);
    };
    zone.appendChild(img);
    zone.classList.add('has-image');
    img.src = imageData.src;
    renderImgTransform(img);
}

function updatePoster3LayoutControls() {
    const card = document.getElementById('gift-layout-card');
    if (card) card.classList.toggle('is-visible', currentTemplateId === 'poster_1' || currentTemplateId === 'poster_3' || currentTemplateId === 'poster_4');
    document.querySelectorAll('[data-poster3-layout]').forEach(btn => {
        btn.classList.toggle('active', Number(btn.dataset.poster3Layout) === poster3GiftLayout);
    });
}

function setPoster3GiftLayout(count) {
    poster3GiftLayout = Math.max(2, Math.min(4, Number(count) || 4));
    applyPoster3GiftLayout(true);
    updatePoster3LayoutControls();
}

function applyPoster3GiftLayout(shouldSaveHistory = false) {
    if (currentTemplateId === 'poster_1') {
        applyPoster1GiftLayout(shouldSaveHistory);
        return;
    }
    if (currentTemplateId === 'poster_4') {
        applyPoster4GiftLayout(shouldSaveHistory);
        return;
    }
    if (currentTemplateId !== 'poster_3') return;

    const positions = {
        4: [
            { left: 1318, top: 472 },
            { left: 1856.5, top: 472 },
            { left: 1318, top: 737 },
            { left: 1856.5, top: 737 }
        ],
        3: [
            { left: 1318, top: 472 },
            { left: 1856.5, top: 472 },
            { left: 1587.25, top: 737 }
        ],
        2: [
            { left: 1318, top: 604 },
            { left: 1856.5, top: 604 }
        ]
    };

    const visiblePositions = positions[poster3GiftLayout] || positions[4];
    const cards = Array.from(document.querySelectorAll('#poster-content [data-poster3-gift-card]'));
    cards.forEach((card, index) => {
        const pos = visiblePositions[index];
        card.style.display = pos ? 'block' : 'none';
        if (!pos) return;
        card.style.left = `${pos.left}px`;
        card.style.top = `${pos.top}px`;
    });

    if (shouldSaveHistory) pushHistory();
}

function applyPoster1GiftLayout(shouldSaveHistory = false) {
    const positions = {
        4: [
            { left: 127, top: 280 },
            { left: 872, top: 280 },
            { left: 1617, top: 280 },
            { left: 2362, top: 280 }
        ],
        3: [
            { left: 127, top: 280 },
            { left: 1244.5, top: 280 },
            { left: 2362, top: 280 }
        ],
        2: [
            { left: 500, top: 280 },
            { left: 2308, top: 280 }
        ]
    };

    const visiblePositions = positions[poster3GiftLayout] || positions[4];
    const cards = Array.from(document.querySelectorAll('#poster-content .gift-card'));
    cards.forEach((card, index) => {
        const pos = visiblePositions[index];
        card.style.display = pos ? 'block' : 'none';
        if (!pos) return;
        card.style.left = `${pos.left}px`;
        card.style.top = `${pos.top}px`;
    });

    if (shouldSaveHistory) pushHistory();
}

function applyPoster4GiftLayout(shouldSaveHistory = false) {
    const positions = {
        4: [
            { left: 459, top: 1717 },
            { left: 1478.45, top: 1717 },
            { left: 2497.91, top: 1717 },
            { left: 3517.36, top: 1717 }
        ],
        3: [
            { left: 459, top: 1717 },
            { left: 1988.18, top: 1717 },
            { left: 3517.36, top: 1717 }
        ],
        2: [
            { left: 838.5, top: 1717 },
            { left: 3138, top: 1717 }
        ]
    };

    const visiblePositions = positions[poster3GiftLayout] || positions[4];
    const cards = Array.from(document.querySelectorAll('#poster-content [data-poster4-gift-card]'));
    cards.forEach((card, index) => {
        const pos = visiblePositions[index];
        card.style.display = pos ? 'block' : 'none';
        if (!pos) return;
        card.style.left = `${pos.left}px`;
        card.style.top = `${pos.top}px`;
    });

    if (shouldSaveHistory) pushHistory();
}

function updatePoster2ModuleControls() {
    const card = document.getElementById('poster2-module-card');
    if (card) card.classList.toggle('is-visible', currentTemplateId === 'poster_2');
    document.querySelectorAll('[data-poster2-modules]').forEach(btn => {
        btn.classList.toggle('active', Number(btn.dataset.poster2Modules) === poster2ModuleCount);
    });
}

function setPoster2ModuleCount(count) {
    poster2ModuleCount = Number(count) === 3 ? 3 : 2;
    applyPoster2ModuleLayout(true);
    updatePoster2ModuleControls();
}

function applyPoster2ModuleLayout(shouldSaveHistory = false) {
    if (currentTemplateId !== 'poster_2') return;

    ensurePoster2ModuleNodes();
    normalizePoster2ModuleNodes();

    const extraNodes = Array.from(document.querySelectorAll('#poster-content [data-poster2-extra-module]'));
    extraNodes.forEach(node => {
        node.style.display = poster2ModuleCount === 3 ? 'block' : 'none';
    });

    if (poster2ModuleCount === 3) applyPoster2ThreeModuleDefaults();

    applyPoster2ModuleTextSizing();
    applyPoster2DynamicVerticalLayout();

    if (shouldSaveHistory) pushHistory();
}

function ensurePoster2ModuleNodes() {
    const hasThirdTitle = document.querySelector('#poster-content [data-poster2-module="3"][data-poster2-role="title"]');
    const hasThirdBody = document.querySelector('#poster-content [data-poster2-module="3"][data-poster2-role="body"]');
    if (hasThirdTitle && hasThirdBody) return;

    const secondBody = document.querySelector('#poster-content [data-poster2-module="2"][data-poster2-role="body"]');
    const insertParent = document.getElementById('poster-content');
    if (!insertParent) return;

    if (!hasThirdTitle) {
        const title = document.createElement('div');
        title.contentEditable = 'true';
        title.dataset.poster2Module = '3';
        title.dataset.poster2Role = 'title';
        title.dataset.poster2ExtraModule = 'true';
        title.dataset.autostackGroup = 'poster2-benefits-copy';
        title.dataset.autostackOrder = '7';
        title.dataset.autostackGap = '120';
        title.style.cssText = "display: none; width: 3060px; left: 224px; top: 3508px; position: absolute; color: #2F3134; font-size: 150px; font-family: 'MiSans', 江城圆体, sans-serif; font-weight: 700; line-height: 168px; white-space: nowrap; word-wrap: normal; overflow-wrap: normal;";
        title.textContent = '神奇麻麻专属赠课(4节):';
        const anchor = secondBody || insertParent.lastElementChild;
        if (anchor) anchor.insertAdjacentElement('afterend', title);
        else insertParent.appendChild(title);
    }

    if (!hasThirdBody) {
        const body = document.createElement('div');
        body.contentEditable = 'true';
        body.dataset.poster2Module = '3';
        body.dataset.poster2Role = 'body';
        body.dataset.poster2ExtraModule = 'true';
        body.dataset.autostackGroup = 'poster2-benefits-copy';
        body.dataset.autostackOrder = '8';
        body.dataset.autostackGap = '90';
        body.style.cssText = "display: none; width: 3060px; left: 232px; top: 3688px; position: absolute; color: #2F3134; font-size: 108px; font-family: 'MiSans', 江城圆体, sans-serif; font-weight: 400; line-height: 136px; word-wrap: break-word;";
        body.textContent = '下单即可获得20000火花币(手动兑换4课时)';
        const thirdTitle = document.querySelector('#poster-content [data-poster2-module="3"][data-poster2-role="title"]');
        if (thirdTitle) thirdTitle.insertAdjacentElement('afterend', body);
        else insertParent.appendChild(body);
    }
}

function normalizePoster2ModuleNodes() {
    const orderMap = {
        '1-title': 1,
        '1-body-0': 2,
        '1-body-1': 3,
        '1-body-2': 4,
        '2-title': 5,
        '2-body-0': 6,
        '3-title': 7,
        '3-body-0': 8
    };
    const moduleBodies = {};

    Array.from(document.querySelectorAll('#poster-content [data-poster2-role]')).forEach(node => {
        const moduleId = node.dataset.poster2Module;
        const role = node.dataset.poster2Role;
        if (!moduleId || !role) return;

        node.dataset.autostackGroup = 'poster2-benefits-copy';
        if (moduleId === '3') node.dataset.poster2ExtraModule = 'true';

        if (role === 'title') {
            node.dataset.autostackOrder = String(orderMap[`${moduleId}-title`] || node.dataset.autostackOrder || 0);
            node.style.left = `${POSTER2_LAYOUT.titleLeft}px`;
            node.style.width = `${POSTER2_LAYOUT.width}px`;
            node.style.maxWidth = `${POSTER2_LAYOUT.width}px`;
            node.style.whiteSpace = 'nowrap';
            node.style.wordWrap = 'normal';
            node.style.overflowWrap = 'normal';
            return;
        }

        moduleBodies[moduleId] = moduleBodies[moduleId] || 0;
        const bodyIndex = moduleBodies[moduleId]++;
        node.dataset.autostackOrder = String(orderMap[`${moduleId}-body-${bodyIndex}`] || node.dataset.autostackOrder || 0);
        node.style.left = `${POSTER2_LAYOUT.bodyLeft}px`;
        node.style.width = `${POSTER2_LAYOUT.width}px`;
        node.style.maxWidth = `${POSTER2_LAYOUT.width}px`;
    });
}

function applyPoster2ThreeModuleDefaults() {
    const titleMap = {
        1: '(一)任务赠课(7.4节课):',
        2: '(二)神奇麻麻专属关单赠课1节:',
        3: '神奇麻麻专属赠课(4节):'
    };

    Object.entries(titleMap).forEach(([moduleId, title]) => {
        const node = document.querySelector(`#poster-content [data-poster2-module="${moduleId}"][data-poster2-role="title"]`);
        if (node && !node.dataset.poster2TitleTouched) node.innerHTML = title;
    });
}

function applyPoster2ModuleTextSizing() {
    if (currentTemplateId !== 'poster_2') return;

    const titles = Array.from(document.querySelectorAll('#poster-content [data-poster2-role="title"]'))
        .filter(node => node.style.display !== 'none');
    titles.forEach(node => {
        const compactTitle = node.textContent.replace(/\s+/g, '');
        if (node.textContent !== compactTitle) node.textContent = compactTitle;
        node.style.whiteSpace = 'nowrap';
        node.style.wordWrap = 'normal';
        node.style.overflowWrap = 'normal';
        node.style.left = `${POSTER2_LAYOUT.titleLeft}px`;
        node.style.width = `${POSTER2_LAYOUT.width}px`;
        node.style.maxWidth = `${POSTER2_LAYOUT.width}px`;
        node.style.fontSize = '150px';
        node.style.lineHeight = '168px';
        const maxWidth = node.clientWidth || POSTER2_LAYOUT.width;
        let fontSize = 150;
        while (node.scrollWidth > maxWidth && fontSize > 76) {
            fontSize -= 4;
            node.style.fontSize = `${fontSize}px`;
            node.style.lineHeight = `${Math.round(fontSize * 1.12)}px`;
        }
    });

    const bodies = Array.from(document.querySelectorAll('#poster-content [data-poster2-role="body"]'))
        .filter(node => node.style.display !== 'none');
    if (!bodies.length) return;

    const visibleTextLength = bodies.reduce((sum, node) => sum + node.innerText.replace(/\s+/g, '').length, 0);
    let bodySize = poster2ModuleCount === 3 ? 104 : 120;
    if (visibleTextLength > 230) bodySize = 94;
    if (visibleTextLength > 330) bodySize = 84;
    const bodyLineHeight = Math.round(bodySize * 1.26);

    bodies.forEach(node => {
        node.style.left = `${POSTER2_LAYOUT.bodyLeft}px`;
        node.style.width = `${POSTER2_LAYOUT.width}px`;
        node.style.maxWidth = `${POSTER2_LAYOUT.width}px`;
        node.style.fontSize = `${bodySize}px`;
        node.style.lineHeight = `${bodyLineHeight}px`;
    });
}

function applyPoster2DynamicVerticalLayout() {
    if (currentTemplateId !== 'poster_2') return;

    const nodes = getPoster2VisibleNodes();
    if (!nodes.length) return;

    fitPoster2BodyTextToHeight(nodes);

    let gaps = getPoster2BaseGaps(nodes);
    let heights = nodes.map(getAutoStackHeight);
    const availableHeight = POSTER2_LAYOUT.bottomLimit - POSTER2_LAYOUT.startTop;
    const totalHeight = heights.reduce((sum, height) => sum + height, 0);
    const totalGap = gaps.reduce((sum, gap) => sum + gap, 0);

    if (totalHeight + totalGap < availableHeight) {
        const extra = Math.min(180, availableHeight - totalHeight - totalGap);
        gaps = gaps.map((gap, index) => index === 0 ? 0 : gap + extra / Math.max(1, gaps.length - 1));
    } else if (totalHeight + totalGap > availableHeight) {
        const minGaps = getPoster2MinGaps(nodes);
        const minGapTotal = minGaps.reduce((sum, gap) => sum + gap, 0);
        const gapRoom = Math.max(minGapTotal, availableHeight - totalHeight);
        const ratio = totalGap <= minGapTotal ? 0 : (gapRoom - minGapTotal) / (totalGap - minGapTotal);
        gaps = gaps.map((gap, index) => Math.max(minGaps[index], minGaps[index] + (gap - minGaps[index]) * Math.max(0, Math.min(1, ratio))));
    }

    let cursorY = POSTER2_LAYOUT.startTop;
    nodes.forEach((node, index) => {
        cursorY += gaps[index];
        node.style.top = `${Math.round(cursorY)}px`;
        cursorY += heights[index];
    });
}

function getPoster2VisibleNodes() {
    return Array.from(document.querySelectorAll('#poster-content [data-autostack-group="poster2-benefits-copy"]'))
        .filter(node => node.style.display !== 'none')
        .sort((a, b) => Number(a.dataset.autostackOrder || 0) - Number(b.dataset.autostackOrder || 0));
}

function fitPoster2BodyTextToHeight(nodes) {
    const bodyNodes = nodes.filter(node => node.dataset.poster2Role === 'body');
    if (!bodyNodes.length) return;

    let bodySize = parseFloat(window.getComputedStyle(bodyNodes[0]).fontSize) || (poster2ModuleCount === 3 ? 104 : 120);
    const minBodySize = poster2ModuleCount === 3 ? 72 : 82;

    while (bodySize > minBodySize) {
        const heights = nodes.map(getAutoStackHeight);
        const minGapTotal = getPoster2MinGaps(nodes).reduce((sum, gap) => sum + gap, 0);
        const totalHeight = heights.reduce((sum, height) => sum + height, 0) + minGapTotal;
        if (totalHeight <= POSTER2_LAYOUT.bottomLimit - POSTER2_LAYOUT.startTop) break;

        bodySize -= 4;
        const lineHeight = Math.round(bodySize * 1.2);
        bodyNodes.forEach(node => {
            node.style.fontSize = `${bodySize}px`;
            node.style.lineHeight = `${lineHeight}px`;
        });
    }
}

function getPoster2BaseGaps(nodes) {
    return nodes.map((node, index) => {
        if (index === 0) return 0;
        const prev = nodes[index - 1];
        if (node.dataset.poster2Role === 'title') return poster2ModuleCount === 3 ? 82 : 145;
        if (prev.dataset.poster2Role === 'title') return poster2ModuleCount === 3 ? 34 : 86;
        return poster2ModuleCount === 3 ? 42 : 74;
    });
}

function getPoster2MinGaps(nodes) {
    return nodes.map((node, index) => {
        if (index === 0) return 0;
        const prev = nodes[index - 1];
        if (node.dataset.poster2Role === 'title') return poster2ModuleCount === 3 ? 36 : 70;
        if (prev.dataset.poster2Role === 'title') return 18;
        return poster2ModuleCount === 3 ? 18 : 28;
    });
}

// ==========================================
// 2.1 文字组件联动自适应规则
// ==========================================
function applyAutoLayoutRules() {
    applyAutoStackRules();
    applyPoster2ModuleTextSizing();
    applyPoster2DynamicVerticalLayout();
    applyGiftTextSizing();
    applyPoster3TextSizing();
    applyPoster3ActivityBadgeLayout();

    const groupedItems = {};
    posterContent.querySelectorAll('[data-autoflow-group]').forEach(item => {
        const groupName = item.dataset.autoflowGroup;
        if (!groupedItems[groupName]) groupedItems[groupName] = [];
        groupedItems[groupName].push(item);
    });

    Object.values(groupedItems).forEach(items => {
        const orderedItems = items.sort((a, b) => Number(a.dataset.autoflowOrder || 0) - Number(b.dataset.autoflowOrder || 0));
        const first = orderedItems[0];
        let cursorX = Number(first.dataset.autoflowLeft || parseFloat(first.style.left) || 0);

        orderedItems.forEach((item, index) => {
            const gap = index === 0 ? 0 : Number(item.dataset.autoflowGap || 0);
            cursorX += gap;

            const width = getAutoFlowWidth(item);
            item.style.left = `${Math.round(cursorX)}px`;
            item.style.width = `${Math.ceil(width)}px`;
            item.style.whiteSpace = 'nowrap';
            item.style.wordWrap = 'normal';
            item.style.overflowWrap = 'normal';

            const editable = item.matches('[contenteditable="true"]') ? item : item.querySelector('[contenteditable="true"]');
            if (editable) {
                editable.style.whiteSpace = 'nowrap';
                editable.style.wordWrap = 'normal';
                editable.style.overflowWrap = 'normal';
            }

            cursorX += width;
        });
    });
}

function applyPoster3TextSizing() {
    if (currentTemplateId !== 'poster_3') return;

    const badge = document.querySelector('#poster-content .poster3-best-badge');
    const text = document.querySelector('#poster-content .poster3-best-badge-text');
    if (badge && text) {
        const targetWidth = Math.max(172, text.scrollWidth + 32);
        badge.style.width = `${Math.ceil(targetWidth)}px`;
    }
}

function applyPoster3ActivityBadgeLayout() {
    if (currentTemplateId !== 'poster_3') return;

    const bg = document.querySelector('#poster-content .poster3-activity-badge-bg');
    const text = document.querySelector('#poster-content .poster3-activity-badge-text');
    if (!bg || !text) return;

    const rightEdge = Number(bg.dataset.rightEdge || 1135);
    const paddingX = 44;
    const minWidth = 300;
    const previousWidth = text.style.width;

    text.style.width = 'auto';
    text.style.whiteSpace = 'nowrap';
    text.style.wordWrap = 'normal';
    text.style.overflowWrap = 'normal';
    const targetWidth = Math.max(minWidth, Math.ceil(text.scrollWidth + paddingX));
    text.style.width = previousWidth;

    const left = rightEdge - targetWidth;
    [bg, text].forEach(node => {
        node.style.width = `${targetWidth}px`;
        node.style.left = `${left}px`;
    });
    text.style.textAlign = 'center';
}

function applyGiftTextSizing() {
    applyPoster1GiftTextSizing();
    applyPoster3GiftTextSizing();
    applyPoster4GiftTextSizing();
}

function applyPoster1GiftTextSizing() {
    if (currentTemplateId !== 'poster_1') return;

    document.querySelectorAll('#poster-content .gift-card').forEach(card => {
        const name = card.querySelector('[data-gift-field="name"]');
        const price = card.querySelector('[data-gift-field="price"]');
        if (!name || !price) return;

        const nameLines = countVisualLines(name);
        const nameLength = getCompactTextLength(name);
        let nameFont = 60;
        let nameLine = 70;
        if (nameLines >= 3 || nameLength > 18) {
            nameFont = 44;
            nameLine = 52;
        } else if (nameLines >= 2 || nameLength > 12) {
            nameFont = 50;
            nameLine = 58;
        } else if (nameLength > 8) {
            nameFont = 54;
            nameLine = 64;
        }

        name.style.fontSize = `${nameFont}px`;
        name.style.lineHeight = `${nameLine}px`;
        name.style.top = nameLines >= 3 ? '592px' : (nameLines >= 2 ? '602px' : '620px');
        name.style.minHeight = `${Math.max(nameLine, nameLines * nameLine)}px`;
        name.style.display = 'flex';
        name.style.alignItems = 'center';
        name.style.justifyContent = 'center';
        name.style.flexDirection = 'column';

        const priceLength = getCompactTextLength(price);
        const priceLines = countVisualLines(price);
        let priceFont = 80;
        let priceLine = 88;
        if (priceLines >= 2 || priceLength > 10) {
            priceFont = 62;
            priceLine = 70;
        } else if (priceLength > 7) {
            priceFont = 70;
            priceLine = 78;
        }
        price.style.fontSize = `${priceFont}px`;
        price.style.lineHeight = `${priceLine}px`;
        price.style.top = `${Math.max(690, parseFloat(name.style.top) + Math.max(nameLine, nameLines * nameLine) + 18)}px`;
        price.style.whiteSpace = priceLength <= 10 ? 'nowrap' : '';
    });
}

function applyPoster3GiftTextSizing() {
    if (currentTemplateId !== 'poster_3') return;

    document.querySelectorAll('#poster-content [data-poster3-gift-card]').forEach(card => {
        const name = card.querySelector('.poster3-gift-name');
        const price = card.querySelector('.poster3-gift-price');
        if (!name || !price) return;

        const nameLines = countVisualLines(name);
        const nameLength = getCompactTextLength(name);
        let nameFont = 36;
        let nameLine = 42;
        if (nameLines >= 3 || nameLength > 18) {
            nameFont = 24;
            nameLine = 29;
        } else if (nameLines >= 2 || nameLength > 12) {
            nameFont = 27;
            nameLine = 32;
        } else if (nameLength > 8) {
            nameFont = 30;
            nameLine = 36;
        }

        name.style.fontSize = `${nameFont}px`;
        name.style.lineHeight = `${nameLine}px`;
        name.style.top = nameLines >= 3 ? '35px' : (nameLines >= 2 ? '42px' : '50px');
        name.style.minHeight = `${Math.max(nameLine, nameLines * nameLine)}px`;

        const priceLength = getCompactTextLength(price);
        const priceLines = countVisualLines(price);
        let priceFont = 46;
        let priceLine = 52;
        if (priceLines >= 2 || priceLength > 10) {
            priceFont = 34;
            priceLine = 40;
        } else if (priceLength > 7) {
            priceFont = 40;
            priceLine = 46;
        }
        price.style.fontSize = `${priceFont}px`;
        price.style.lineHeight = `${priceLine}px`;
        price.style.top = `${Math.max(104, parseFloat(name.style.top) + Math.max(nameLine, nameLines * nameLine) + 8)}px`;
        price.style.whiteSpace = priceLength <= 10 ? 'nowrap' : '';
    });
}

function applyPoster4GiftTextSizing() {
    if (currentTemplateId !== 'poster_4') return;

    document.querySelectorAll('#poster-content [data-poster4-gift-card]').forEach(card => {
        const copy = card.querySelector('.poster4-gift-copy');
        const name = card.querySelector('.poster4-gift-name');
        const price = card.querySelector('.poster4-gift-price');
        if (!copy || !name || !price) return;

        const nameLines = countVisualLines(name);
        const nameLength = getCompactTextLength(name);
        let nameFont = 82;
        let nameLine = 96;
        if (nameLines >= 3 || nameLength > 20) {
            nameFont = 58;
            nameLine = 68;
        } else if (nameLines >= 2 || nameLength > 13) {
            nameFont = 68;
            nameLine = 80;
        } else if (nameLength > 9) {
            nameFont = 74;
            nameLine = 88;
        }

        const priceLength = getCompactTextLength(price);
        const priceLines = countVisualLines(price);
        let priceFont = 102;
        let priceLine = 118;
        if (priceLines >= 2 || priceLength > 12) {
            priceFont = 76;
            priceLine = 88;
        } else if (priceLength > 8) {
            priceFont = 88;
            priceLine = 102;
        }

        name.style.fontSize = `${nameFont}px`;
        name.style.lineHeight = `${nameLine}px`;
        price.style.fontSize = `${priceFont}px`;
        price.style.lineHeight = `${priceLine}px`;
        price.style.whiteSpace = priceLength <= 12 ? 'nowrap' : '';

        const totalHeight = Math.max(nameLine, nameLines * nameLine) + Math.max(priceLine, priceLines * priceLine);
        copy.style.justifyContent = totalHeight > 300 ? 'center' : 'center';
        copy.style.gap = totalHeight > 300 ? '10px' : '0px';
    });
}

function getCompactTextLength(node) {
    return (node.innerText || node.textContent || '').replace(/\s+/g, '').length;
}

function countVisualLines(node) {
    const html = node.innerHTML || '';
    const brLines = (html.match(/<br\s*\/?>/gi) || []).length + 1;
    const text = (node.innerText || node.textContent || '').trim();
    const naturalLines = text ? text.split(/\n+/).length : 1;
    return Math.max(1, brLines, naturalLines);
}

function applyAutoStackRules() {
    if (currentTemplateId === 'poster_2') return;
    const groupedItems = {};
    posterContent.querySelectorAll('[data-autostack-group]').forEach(item => {
        const groupName = item.dataset.autostackGroup;
        if (!groupedItems[groupName]) groupedItems[groupName] = [];
        groupedItems[groupName].push(item);
    });

    Object.values(groupedItems).forEach(items => {
        const orderedItems = items.sort((a, b) => Number(a.dataset.autostackOrder || 0) - Number(b.dataset.autostackOrder || 0));
        const first = orderedItems[0];
        let cursorY = Number(first.dataset.autostackTop || parseFloat(first.style.top) || 0);
        const bottomLimit = Number(first.dataset.autostackBottom || 0);
        const minGap = Number(first.dataset.autostackMinGap || 0);
        const heights = orderedItems.map(getAutoStackHeight);
        let gaps = orderedItems.map((item, index) => index === 0 ? 0 : Number(item.dataset.autostackGap || 0));

        if (bottomLimit > cursorY) {
            const totalHeight = heights.reduce((sum, height) => sum + height, 0);
            const availableGap = bottomLimit - cursorY - totalHeight;
            const gapIndexes = gaps.map((gap, index) => gap > 0 ? index : -1).filter(index => index >= 0);

            if (gapIndexes.length && availableGap < gaps.reduce((sum, gap) => sum + gap, 0)) {
                const minGapTotal = minGap * gapIndexes.length;
                const scale = Math.max(0, (availableGap - minGapTotal) / Math.max(1, gaps.reduce((sum, gap) => sum + gap, 0) - minGapTotal));
                gaps = gaps.map((gap, index) => {
                    if (index === 0 || gap <= 0) return gap;
                    return Math.max(minGap, minGap + (gap - minGap) * scale);
                });
            }
        }

        orderedItems.forEach((item, index) => {
            cursorY += gaps[index];
            item.style.top = `${Math.round(cursorY)}px`;
            cursorY += heights[index];
        });
    });
}

function getAutoStackHeight(item) {
    const computed = window.getComputedStyle(item);
    const lineHeight = parseFloat(computed.lineHeight) || parseFloat(computed.fontSize) || 0;
    const minHeight = Number(item.dataset.autostackMinHeight || lineHeight || item.offsetHeight || 0);
    return Math.max(minHeight, item.scrollHeight || item.offsetHeight || 0);
}

function getAutoFlowWidth(item) {
    const minWidth = Number(item.dataset.autoflowMinWidth || parseFloat(item.style.width) || item.offsetWidth || 0);
    const measureTarget = item.dataset.autoflowMeasure ? item.querySelector(item.dataset.autoflowMeasure) : item;
    const target = measureTarget || item;
    const paddingX = Number(item.dataset.autoflowPaddingX || 24);
    const previousWidth = item.style.width;

    item.style.width = 'auto';
    target.style.whiteSpace = 'nowrap';
    target.style.wordWrap = 'normal';
    target.style.overflowWrap = 'normal';

    const measuredWidth = target.scrollWidth + paddingX;
    item.style.width = previousWidth;

    return Math.max(minWidth, measuredWidth);
}


// ==========================================
// 3. 完美居中与缩放平移引擎
// ==========================================
let transformState = { scale: 0.16, x: 0, y: 0 };
let isPanning = false, startPanMouse = { x: 0, y: 0 }, startPanOffset = { x: 0, y: 0 };

function rgbToHex(rgb) {
    const match = rgb.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)/);
    if (!match) return rgb;
    function hex(x) { return ("0" + parseInt(x).toString(16)).slice(-2); }
    return "#" + hex(match[1]) + hex(match[2]) + hex(match[3]);
}

function autoFitPoster() {
    const rect = previewContainer.getBoundingClientRect();
    const vw = rect.width; const vh = rect.height;
    if (vw === 0 || vh === 0) { setTimeout(autoFitPoster, 50); return; }

    const posterW = currentTemplateConfig.width;
    const posterH = currentTemplateConfig.height;
    
    const targetHeight = vh * 0.80; 
    const targetWidth = vw * 0.90;  
    
    transformState.scale = Math.min(targetWidth / posterW, targetHeight / posterH);
    if (isNaN(transformState.scale)) transformState.scale = 0.15;
    
    transformState.x = (vw - posterW * transformState.scale) / 2;
    transformState.y = (vh - posterH * transformState.scale) / 2;
    applyTransform();
}

function applyTransform() {
    transformLayer.style.transform = `translate(${transformState.x}px, ${transformState.y}px) scale(${transformState.scale})`;
    zoomDisplay.innerText = `${Math.round(transformState.scale * 100)}%`;
}

previewContainer.addEventListener('mousedown', (e) => {
    if (e.target.hasAttribute('contenteditable') || e.target.classList.contains('uploaded-img') || e.target.closest('.upload-zone') || e.target.closest('.floating-toolbar')) return;
    isPanning = true; previewContainer.style.cursor = 'grabbing';
    startPanMouse = { x: e.clientX, y: e.clientY }; startPanOffset = { x: transformState.x, y: transformState.y };
});
window.addEventListener('mousemove', (e) => {
    if (!isPanning) return;
    transformState.x = startPanOffset.x + (e.clientX - startPanMouse.x);
    transformState.y = startPanOffset.y + (e.clientY - startPanMouse.y);
    applyTransform();
});
window.addEventListener('mouseup', () => { if (isPanning) { isPanning = false; previewContainer.style.cursor = 'grab'; } });
window.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey) {
        if (e.key === '=' || e.key === '+') { e.preventDefault(); zoomCanvas(1.1); } 
        else if (e.key === '-') { e.preventDefault(); zoomCanvas(0.9); }
    }
});

function zoomCanvas(factor) {
    const oldScale = transformState.scale;
    const newScale = Math.max(0.02, Math.min(5, oldScale * factor));
    const rect = previewContainer.getBoundingClientRect();
    const centerX = rect.width / 2; const centerY = rect.height / 2;
    transformState.x = centerX - (centerX - transformState.x) * (newScale / oldScale);
    transformState.y = centerY - (centerY - transformState.y) * (newScale / oldScale);
    transformState.scale = newScale;
    applyTransform();
}


// ==========================================
// 4. 文字编辑与样式绑定
// ==========================================
let activeTextElement = null;
let lastTextSelectionRange = null;
const inputContent = document.getElementById('edit-content'), inputSize = document.getElementById('edit-size');
const inputWeight = document.getElementById('edit-weight'), inputColor = document.getElementById('edit-color'), inputColorHex = document.getElementById('edit-color-hex');

document.addEventListener('mousedown', (e) => {
    if (e.target.hasAttribute('contenteditable')) {
        if(activeTextElement) activeTextElement.classList.remove('is-active');
        activeTextElement = e.target; activeTextElement.classList.add('is-active');
        lastTextSelectionRange = null;
        
        const computed = window.getComputedStyle(activeTextElement);
        inputContent.value = activeTextElement.innerHTML.replace(/<br\s*[\/]?>/gi, '\n');
        inputSize.value = parseFloat(computed.fontSize);
        const weight = computed.fontWeight; inputWeight.value = { 'normal': '400', 'bold': '700' }[weight] || weight;
        
        let hexColor = rgbToHex(computed.color);
        if (activeTextElement.style.color && activeTextElement.style.color.includes('var(')) {
            const varName = activeTextElement.style.color.match(/var\((--[\w-]+)\)/)[1];
            hexColor = rgbToHex(window.getComputedStyle(posterContentWrapper).getPropertyValue(varName).trim());
        }
        if(hexColor.length > 7 || hexColor.startsWith('rgba')) hexColor = '#000000';
        
        inputColor.value = hexColor; inputColorHex.innerText = hexColor.toUpperCase();
        document.getElementById('text-empty-state').style.display = 'none'; document.getElementById('text-active-state').style.display = 'block';
    } else if (!e.target.closest('.sidebar') && !e.target.closest('.floating-toolbar')) {
        if(activeTextElement) activeTextElement.classList.remove('is-active');
        activeTextElement = null;
        if (!e.target.classList.contains('uploaded-img')) clearPrizeImageSelection();
        document.getElementById('text-empty-state').style.display = 'block'; document.getElementById('text-active-state').style.display = 'none';
    }
});

function syncTextStyles() {
    if (!activeTextElement) return;
    activeTextElement.style.fontSize = inputSize.value + 'px';
    activeTextElement.style.fontWeight = inputWeight.value;
    activeTextElement.innerHTML = inputContent.value.replace(/\n/g, '<br>');
    inputColorHex.innerText = inputColor.value.toUpperCase();
    syncSharedGiftDataFromPoster();
    applyAutoLayoutRules();
}

inputContent.addEventListener('input', syncTextStyles);
inputSize.addEventListener('input', syncTextStyles);
inputWeight.addEventListener('change', syncTextStyles);
inputColor.addEventListener('input', applySelectedTextColor);
[inputContent, inputSize, inputWeight, inputColor].forEach(el => { el.addEventListener('change', pushHistory); });

document.addEventListener('selectionchange', () => {
    if (!activeTextElement) return;
    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0 || selection.isCollapsed) return;
    const range = selection.getRangeAt(0);
    if (activeTextElement.contains(range.commonAncestorContainer)) {
        lastTextSelectionRange = range.cloneRange();
    }
});

function applySelectedTextColor() {
    if (!activeTextElement) return;
    const color = inputColor.value;
    const range = getActiveTextSelectionRange();
    if (range) {
        const span = document.createElement('span');
        span.style.color = color;
        try {
            const contents = range.extractContents();
            span.appendChild(contents);
            range.insertNode(span);
            const selection = window.getSelection();
            selection.removeAllRanges();
            const newRange = document.createRange();
            newRange.selectNodeContents(span);
            selection.addRange(newRange);
            lastTextSelectionRange = newRange.cloneRange();
        } catch (e) {
            activeTextElement.style.color = color;
        }
    } else {
        activeTextElement.style.color = color;
    }
    inputColorHex.innerText = color.toUpperCase();
    inputContent.value = activeTextElement.innerHTML.replace(/<br\s*[\/]?>/gi, '\n');
    syncSharedGiftDataFromPoster();
    applyAutoLayoutRules();
}

function getActiveTextSelectionRange() {
    const selection = window.getSelection();
    if (selection && selection.rangeCount > 0 && !selection.isCollapsed) {
        const range = selection.getRangeAt(0);
        if (activeTextElement?.contains(range.commonAncestorContainer)) return range.cloneRange();
    }
    if (lastTextSelectionRange && activeTextElement?.contains(lastTextSelectionRange.commonAncestorContainer)) {
        return lastTextSelectionRange.cloneRange();
    }
    return null;
}

let textInputTimer = null;
document.addEventListener('input', (e) => {
    if (e.target.hasAttribute('contenteditable')) {
        if(activeTextElement === e.target) inputContent.value = e.target.innerHTML.replace(/<br\s*[\/]?>/gi, '\n');
        if (e.target.dataset.poster2Role === 'title') e.target.dataset.poster2TitleTouched = 'true';
        syncSharedGiftDataFromPoster();
        applyAutoLayoutRules();
        clearTimeout(textInputTimer); textInputTimer = setTimeout(pushHistory, 800);
    }
});


// ==========================================
// 5. 图片上传与不裁剪渲染 (Masking)
// ==========================================
let activeUploadZone = null, activeImage = null;
let isMovingImage = false, startImgMouse = { x: 0, y: 0 }, startImgOffset = { x: 0, y: 0 };

document.addEventListener('click', (e) => {
    const zone = e.target.closest('.upload-zone');
    if (zone && !e.target.classList.contains('uploaded-img')) {
        activeUploadZone = zone; document.getElementById('hidden-file-input').click();
    }
});

document.getElementById('hidden-file-input').addEventListener('change', (e) => {
    if (e.target.files && e.target.files[0] && activeUploadZone) { handleImageFile(e.target.files[0], activeUploadZone); e.target.value = ''; }
});
document.addEventListener('dragover', (e) => { if(e.target.closest('.upload-zone')) e.preventDefault(); });
document.addEventListener('drop', (e) => {
    const zone = e.target.closest('.upload-zone');
    if (zone) { e.preventDefault(); if (e.dataTransfer.files[0]) handleImageFile(e.dataTransfer.files[0], zone); }
});
document.addEventListener('paste', (e) => {
    const file = Array.from(e.clipboardData?.files || []).find(item => item.type.startsWith('image/'));
    if (!file) return;
    const focusedZone = document.querySelector('.upload-zone:hover') || activeUploadZone || getDefaultUploadZone();
    if (focusedZone) {
        e.preventDefault();
        handleImageFile(file, focusedZone);
    }
});

function handleImageFile(file, zone) {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (event) => {
        const oldImg = zone.querySelector('.uploaded-img'); if (oldImg) oldImg.remove();
        const img = document.createElement('img');
        img.className = 'uploaded-img'; img.dataset.x = '0'; img.dataset.y = '0'; img.dataset.scale = '1'; img.dataset.layoutAdjusted = 'false';
        img.onload = () => {
            img.style.width = `${img.naturalWidth}px`;
            img.style.height = `${img.naturalHeight}px`;
            centerImageInZone(img, zone, getInitialImageScale(img, zone));
            renderImgTransform(img);
            selectPrizeImage(img);
            syncSharedGiftDataFromPoster({ resetImageLayoutsFor: zone.dataset.id });
            pushHistory();
        };
        zone.appendChild(img); zone.classList.add('has-image');
        img.src = event.target.result;
    };
    reader.readAsDataURL(file);
}

function renderImgTransform(img) { img.style.transform = `translate(${img.dataset.x}px, ${img.dataset.y}px) scale(${img.dataset.scale})`; }

function getInitialImageScale(img, zone) {
    const naturalWidth = img.naturalWidth || parseFloat(img.style.width) || 1;
    const naturalHeight = img.naturalHeight || parseFloat(img.style.height) || 1;
    const ratioX = zone.clientWidth / naturalWidth;
    const ratioY = zone.clientHeight / naturalHeight;
    return Math.min(ratioX, ratioY);
}

function centerImageInZone(img, zone, scale = parseFloat(img.dataset.scale || '1')) {
    const naturalWidth = img.naturalWidth || parseFloat(img.style.width) || 1;
    const naturalHeight = img.naturalHeight || parseFloat(img.style.height) || 1;
    img.dataset.scale = scale;
    img.dataset.x = (zone.clientWidth - naturalWidth * scale) / 2;
    img.dataset.y = (zone.clientHeight - naturalHeight * scale) / 2;
}

function detectImageContentBounds(img) {
    const naturalWidth = img.naturalWidth || 1;
    const naturalHeight = img.naturalHeight || 1;
    const maxSide = 700;
    const sampleScale = Math.min(1, maxSide / Math.max(naturalWidth, naturalHeight));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(naturalWidth * sampleScale));
    canvas.height = Math.max(1, Math.round(naturalHeight * sampleScale));

    try {
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
        let minX = canvas.width;
        let minY = canvas.height;
        let maxX = -1;
        let maxY = -1;

        for (let y = 0; y < canvas.height; y++) {
            for (let x = 0; x < canvas.width; x++) {
                const alpha = pixels[(y * canvas.width + x) * 4 + 3];
                if (alpha <= 12) continue;
                if (x < minX) minX = x;
                if (y < minY) minY = y;
                if (x > maxX) maxX = x;
                if (y > maxY) maxY = y;
            }
        }

        if (maxX < minX || maxY < minY) return getFullImageBounds(img);
        const padding = 1 / sampleScale;
        return {
            x: Math.max(0, minX / sampleScale - padding),
            y: Math.max(0, minY / sampleScale - padding),
            width: Math.min(naturalWidth, (maxX - minX + 1) / sampleScale + padding * 2),
            height: Math.min(naturalHeight, (maxY - minY + 1) / sampleScale + padding * 2)
        };
    } catch (e) {
        return getFullImageBounds(img);
    }
}

function getFullImageBounds(img) {
    return {
        x: 0,
        y: 0,
        width: img.naturalWidth || parseFloat(img.style.width) || 1,
        height: img.naturalHeight || parseFloat(img.style.height) || 1
    };
}

function setImageContentBounds(img, bounds) {
    const safeBounds = bounds || getFullImageBounds(img);
    img.dataset.contentX = String(safeBounds.x || 0);
    img.dataset.contentY = String(safeBounds.y || 0);
    img.dataset.contentW = String(safeBounds.width || 1);
    img.dataset.contentH = String(safeBounds.height || 1);
}

function getImageContentBounds(img) {
    const full = getFullImageBounds(img);
    return {
        x: Number(img.dataset.contentX || 0),
        y: Number(img.dataset.contentY || 0),
        width: Number(img.dataset.contentW || full.width),
        height: Number(img.dataset.contentH || full.height)
    };
}

function getDefaultUploadZone() {
    return document.querySelector('#poster-content .upload-zone.has-image')
        || document.querySelector('#poster-content .upload-zone[data-id]');
}

function scaleImageAroundCenter(img, newScale) {
    const oldScale = parseFloat(img.dataset.scale || '1');
    const naturalWidth = img.naturalWidth || parseFloat(img.style.width) || 1;
    const naturalHeight = img.naturalHeight || parseFloat(img.style.height) || 1;
    const oldX = parseFloat(img.dataset.x || '0');
    const oldY = parseFloat(img.dataset.y || '0');
    const centerX = oldX + naturalWidth * oldScale / 2;
    const centerY = oldY + naturalHeight * oldScale / 2;
    img.dataset.scale = newScale;
    img.dataset.x = centerX - naturalWidth * newScale / 2;
    img.dataset.y = centerY - naturalHeight * newScale / 2;
    renderImgTransform(img);
}

function selectPrizeImage(img) {
    if (activeImage && activeImage !== img) activeImage.classList.remove('is-selected');
    activeImage = img;
    if (activeImage) activeImage.classList.add('is-selected');
    updateImageScaleControl();
}

function clearPrizeImageSelection() {
    if (activeImage) activeImage.classList.remove('is-selected');
    activeImage = null;
    updateImageScaleControl();
}

function normalizeHexColor(hex) {
    const raw = String(hex || '').trim().replace('#', '');
    if (/^[0-9a-fA-F]{3}$/.test(raw)) return `#${raw.split('').map(ch => ch + ch).join('')}`;
    if (/^[0-9a-fA-F]{6}$/.test(raw)) return `#${raw}`;
    return '#D7373C';
}

function mixHexWithBlack(hex, amount = 0.28) {
    const normalized = normalizeHexColor(hex).slice(1);
    const value = parseInt(normalized, 16);
    const r = (value >> 16) & 255;
    const g = (value >> 8) & 255;
    const b = value & 255;
    const mix = channel => Math.max(0, Math.min(255, Math.round(channel * (1 - amount))));
    return `#${[mix(r), mix(g), mix(b)].map(channel => channel.toString(16).padStart(2, '0')).join('').toUpperCase()}`;
}

function updateDerivedColorVariables() {
    const accentRed = getComputedStyle(posterContentWrapper).getPropertyValue('--accent-red-color').trim()
        || document.getElementById('color-accent-red')?.value
        || currentTemplateConfig?.colors?.red
        || '#D7373C';
    posterContentWrapper.style.setProperty('--accent-red-shadow', mixHexWithBlack(accentRed, 0.28));
}

function applyPoster4ShadowColor(root) {
    if (!root) return;
    Array.from(root.querySelectorAll('div')).forEach(node => {
        const style = node.getAttribute('style') || '';
        const isPoster4TopShadow = style.includes('width: 2703px')
            && style.includes('height: 883px')
            && style.includes('left: 1918px')
            && style.includes('top: 470px');
        const isPoster4LiveBadge = style.includes('left: 1919px')
            && style.includes('top: 444px')
            && style.includes('inline-flex');
        if (!isPoster4TopShadow && !isPoster4LiveBadge) return;
        node.style.background = 'var(--accent-red-shadow)';
        node.style.backgroundColor = 'var(--accent-red-shadow)';
    });
}

function updateImageScaleControl() {
    const card = document.getElementById('image-control-card');
    const slider = document.getElementById('image-scale-slider');
    const value = document.getElementById('image-scale-value');
    if (!card || !slider || !value) return;

    const hasImage = !!activeImage;
    card.classList.toggle('is-visible', hasImage);
    if (!hasImage) return;

    const scalePercent = Math.round(parseFloat(activeImage.dataset.scale || '1') * 100);
    slider.value = Math.max(Number(slider.min), Math.min(Number(slider.max), scalePercent));
    value.innerText = `${slider.value}%`;
}

document.addEventListener('mousedown', (e) => {
    if (e.target.classList.contains('uploaded-img')) {
        isMovingImage = true;
        selectPrizeImage(e.target);
        startImgMouse = { x: e.clientX, y: e.clientY }; startImgOffset = { x: parseFloat(activeImage.dataset.x), y: parseFloat(activeImage.dataset.y) };
        e.stopPropagation(); e.preventDefault();
    }
});
document.addEventListener('mousemove', (e) => {
    if (!isMovingImage || !activeImage) return;
    activeImage.dataset.x = startImgOffset.x + (e.clientX - startImgMouse.x) / transformState.scale;
    activeImage.dataset.y = startImgOffset.y + (e.clientY - startImgMouse.y) / transformState.scale;
    renderImgTransform(activeImage);
});
document.addEventListener('mouseup', () => {
    if (isMovingImage) {
        isMovingImage = false;
        if (activeImage) activeImage.dataset.layoutAdjusted = 'true';
        syncSharedGiftDataFromPoster({ imageLayoutAdjusted: true });
        pushHistory();
        updateImageScaleControl();
    }
});

document.addEventListener('wheel', (e) => {
    const zone = e.target.closest('.upload-zone');
    if (zone) {
        const img = zone.querySelector('.uploaded-img');
        if (img) {
            e.preventDefault();
            let s = parseFloat(img.dataset.scale);
            s = Math.max(0.05, Math.min(10, s * (e.deltaY < 0 ? 1.05 : 0.95)));
            scaleImageAroundCenter(img, s);
            img.dataset.layoutAdjusted = 'true';
            syncSharedGiftDataFromPoster({ imageLayoutAdjusted: true });
            clearTimeout(window.wheelHistoryTimer); window.wheelHistoryTimer = setTimeout(pushHistory, 300);
        }
    }
}, { passive: false });

document.getElementById('image-scale-slider').addEventListener('input', (e) => {
    if (!activeImage) return;
    scaleImageAroundCenter(activeImage, Number(e.target.value) / 100);
    activeImage.dataset.layoutAdjusted = 'true';
    document.getElementById('image-scale-value').innerText = `${e.target.value}%`;
    syncSharedGiftDataFromPoster({ imageLayoutAdjusted: true });
});

document.getElementById('image-scale-slider').addEventListener('change', () => {
    if (activeImage) pushHistory();
});

const colorBindings = [ { id: 'color-bg', hexId: 'hex-bg', cssVar: '--main-bg-color' }, { id: 'color-accent-red', hexId: 'hex-accent-red', cssVar: '--accent-red-color' }, { id: 'color-accent-yellow', hexId: 'hex-accent-yellow', cssVar: '--accent-yellow-text' } ];
colorBindings.forEach(b => {
    const el = document.getElementById(b.id), hexEl = document.getElementById(b.hexId);
    el.addEventListener('input', (e) => {
        posterContentWrapper.style.setProperty(b.cssVar, e.target.value);
        hexEl.innerText = e.target.value.toUpperCase();
        updateDerivedColorVariables();
        applyPoster4ShadowColor(posterContent);
    });
    el.addEventListener('change', pushHistory);
});


// ==========================================
// 6. Gemini 智能文案处理引擎 🌟 (核心新增功能)
// ==========================================
const GEMINI_MODELS = ['gemini-3.1', 'gemini-3.5-flash', 'gemini-2.5-flash', 'gemini-2.0-flash'];
let aiSourceImage = null;

function saveApiKey() {
    const val = document.getElementById('api-key-input').value;
    if(val.trim() === '') {
        showAIStatus('API Key 不能为空。', 'error');
        return;
    }
    localStorage.setItem('gemini_api_key_promax', val.trim());
    showAIStatus('Gemini API 配置已保存。', 'success');
}

function loadApiKey() {
    const val = localStorage.getItem('gemini_api_key_promax');
    if(val) document.getElementById('api-key-input').value = val;
}

function toggleAIPanel() {
    const panel = document.getElementById('ai-panel-content');
    const icon = document.getElementById('ai-toggle-icon');
    if (panel.style.display === 'none') {
        panel.style.display = 'block';
        icon.style.transform = 'rotate(180deg)';
    } else {
        panel.style.display = 'none';
        icon.style.transform = 'rotate(0deg)';
    }
}

async function processWithGemini() {
    const apiKey = localStorage.getItem('gemini_api_key_promax');
    if (!apiKey) {
        showAIStatus('请先在右上角配置并保存 Gemini API Key。', 'error');
        return;
    }

    const promptInput = document.getElementById('ai-prompt').value.trim();
    const batchCopy = document.getElementById('ai-batch-copy').value.trim();
    if (!promptInput && !batchCopy && !aiSourceImage) {
        showAIStatus('请输入修改指令、批量文案，或上传一张含文字的图片。', 'error');
        return;
    }

    const btn = document.getElementById('btn-gemini');
    btn.innerText = "处理中...";
    btn.disabled = true;
    showAIStatus(aiSourceImage ? '正在识别图片文字并匹配海报位置...' : '正在匹配文案位置...', 'loading');

    const textNodes = Array.from(document.querySelectorAll('#poster-content [contenteditable="true"]'));
    const textData = collectTextNodeData(textNodes);

    const systemPrompt = `你是一个海报文案填充与修改引擎。你会收到当前海报中所有可编辑文本节点，每个节点包含 id、原始 HTML、纯文本、位置、字号、父级上下文。
用户修改/匹配指令：
${promptInput || '无'}

用户批量文案：
${batchCopy || '无'}

如果用户提供了图片，请先识别图片中的文字，再把识别出的文字与批量文案一起使用。
任务：
1. 根据语义、数字、价格、课时、日期、礼品、规则说明、标题、副标题和节点位置，自动判断每段新文案应该填入哪个节点。
2. 没有明确匹配的新文案不要硬塞；不需要修改的节点不要返回。
3. 如果只是替换某些数字或词语，只修改对应节点。
4. 如果当前是海报2，并且文案明显包含三类权益/三段模块/“(三)”/“第三”，返回 poster2ModuleCount: 3；否则返回 poster2ModuleCount: 2。
5. 奖品/商品节点 id 采用 gift_1_name、gift_1_price、gift_2_name、gift_2_price 这种格式时，数字表示当前海报画面中的视觉顺序：同一行从左到右，多行时从上到下再从左到右。用户一次提供多个商品文案时，必须按这个视觉顺序依次填入。

严格约束原则：
1. 必须保留原始 HTML 标签结构，例如 <br>、<span>，不要破坏排版。
2. 只能修改文字内容，不要增加解释文案到海报里。
3. 输出必须是合法 JSON，不要 Markdown，不要反引号。
4. JSON 格式必须为：{"replacements":{"节点id":"替换后的完整 HTML 字符串"},"poster2ModuleCount":2或3,"summary":"一句话说明改了什么"}。

当前海报文本节点：
${JSON.stringify(textData)}`;

    try {
        const parts = [{ text: systemPrompt }];
        if (aiSourceImage) {
            parts.push({
                inline_data: {
                    mime_type: aiSourceImage.mimeType,
                    data: aiSourceImage.base64
                }
            });
        }

        const resData = await callGemini(apiKey, parts);
        const resultText = resData.candidates?.[0]?.content?.parts?.map(part => part.text || '').join('').trim();
        if (!resultText) throw new Error('模型没有返回可用内容。');

        const parsed = extractJsonFromModelText(resultText);
        const replacements = parsed.replacements || parsed;
        const appliedCount = applyAIReplacements(replacements, textNodes, textData);
        const inferredPoster2Count = inferPoster2ModuleCount(promptInput, batchCopy, parsed);
        if (inferredPoster2Count) {
            poster2ModuleCount = inferredPoster2Count;
            applyPoster2ModuleLayout(false);
            updatePoster2ModuleControls();
        }
        syncSharedGiftDataFromPoster();
        applyAutoLayoutRules();

        if (appliedCount > 0) {
            pushHistory();
            showAIStatus(`已更新 ${appliedCount} 处文案。${parsed.summary || ''}`, 'success');
        } else {
            showAIStatus('AI 未找到需要更新的文案位置。可以补充更明确的文案或上传更清晰的图片。', 'error');
        }
        
    } catch (err) {
        showAIStatus(`AI 处理失败：${err.message}`, 'error');
    } finally {
        btn.innerText = "✨ AI 智能填充/修改";
        btn.disabled = false;
    }
}

function applyAIReplacements(replacements, textNodes, textData) {
    if (!replacements || typeof replacements !== 'object') return 0;

    const nodeByKey = new Map();
    textData.forEach((item, idx) => {
        const node = textNodes[idx];
        const keys = [item.id, String(idx), ...(item.aliases || [])];
        keys.forEach(key => {
            if (key !== undefined && key !== null) nodeByKey.set(String(key), node);
        });
    });

    let appliedCount = 0;
    Object.entries(replacements).forEach(([key, value]) => {
        let replacement = value;
        if (replacement && typeof replacement === 'object') {
            replacement = replacement.html ?? replacement.value ?? replacement.text;
        }
        if (typeof replacement !== 'string') return;

        const node = nodeByKey.get(String(key));
        if (!node || replacement === node.innerHTML) return;
        node.innerHTML = replacement;
        appliedCount += 1;
    });

    return appliedCount;
}

function collectTextNodeData(textNodes) {
    const posterRect = posterContent.getBoundingClientRect();
    const scale = transformState.scale || 1;
    const giftOrderMap = getGiftVisualOrderMap();
    return textNodes.map((node, idx) => {
        const rect = node.getBoundingClientRect();
        const computed = window.getComputedStyle(node);
        const parentText = node.parentElement ? node.parentElement.innerText.replace(/\s+/g, ' ').slice(0, 160) : '';
        const stableMeta = getTextNodeStableMeta(node, idx, giftOrderMap);
        return {
            id: stableMeta.id,
            index: idx,
            role: stableMeta.role,
            aliases: stableMeta.aliases,
            html: node.innerHTML,
            text: node.innerText,
            parentText,
            box: {
                x: Math.round((rect.left - posterRect.left) / scale),
                y: Math.round((rect.top - posterRect.top) / scale),
                width: Math.round(rect.width / scale),
                height: Math.round(rect.height / scale)
            },
            fontSize: computed.fontSize,
            fontWeight: computed.fontWeight,
            color: computed.color
        };
    });
}

function getTextNodeStableMeta(node, idx, giftOrderMap) {
    const giftId = node.dataset.giftId;
    const giftField = node.dataset.giftField;
    if (giftId && giftField) {
        const visualOrder = giftOrderMap.get(giftId);
        const orderedId = visualOrder ? `gift_${visualOrder}_${giftField}` : `${giftId}_${giftField}`;
        return {
            id: orderedId,
            aliases: [String(idx), `${giftId}_${giftField}`, `${giftId}.${giftField}`],
            role: visualOrder
                ? `第${visualOrder}个奖品${giftField === 'price' ? '价格' : '名称'}，按当前海报视觉顺序排序`
                : `奖品${giftField === 'price' ? '价格' : '名称'}`
        };
    }

    return {
        id: String(idx),
        aliases: [],
        role: ''
    };
}

function getGiftVisualOrderMap() {
    const giftNameNodes = Array.from(document.querySelectorAll('#poster-content [data-gift-id][data-gift-field="name"]'));
    const seen = new Map();
    const scale = transformState.scale || 1;

    giftNameNodes.forEach(node => {
        const giftId = node.dataset.giftId;
        if (!giftId || seen.has(giftId)) return;
        const card = node.closest('[data-poster4-gift-card], [data-poster3-gift-card], .gift-card') || node;
        const rect = card.getBoundingClientRect();
        seen.set(giftId, {
            giftId,
            x: rect.left / scale,
            y: rect.top / scale
        });
    });

    return new Map(
        Array.from(seen.values())
            .sort((a, b) => {
                const sameRow = Math.abs(a.y - b.y) < 80;
                if (sameRow) return a.x - b.x;
                return a.y - b.y || a.x - b.x;
            })
            .map((item, idx) => [item.giftId, idx + 1])
    );
}

function inferPoster2ModuleCount(promptInput, batchCopy, parsedResult) {
    if (currentTemplateId !== 'poster_2') return null;
    const explicitCount = Number(parsedResult?.poster2ModuleCount);
    if (explicitCount === 2 || explicitCount === 3) return explicitCount;

    const sourceText = `${promptInput}\n${batchCopy}\n${JSON.stringify(parsedResult?.replacements || {})}`;
    if (/[（(]三[）)]|第三|三类|三个模块|3个模块|模块3/.test(sourceText)) return 3;
    return null;
}

async function callGemini(apiKey, parts) {
    let lastError = null;
    for (const model of GEMINI_MODELS) {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-goog-api-key': apiKey
            },
            body: JSON.stringify({
                contents: [{ parts }],
                generationConfig: {
                    temperature: 0.1,
                    responseMimeType: 'application/json'
                }
            })
        });

        const raw = await response.text();
        let data = {};
        try { data = raw ? JSON.parse(raw) : {}; } catch (e) { data = { raw }; }

        if (response.ok && !data.error) return data;

        lastError = new Error(data.error?.message || data.raw || `HTTP ${response.status}`);
        const canTryNextModel = response.status === 404 || /model|not found|not supported/i.test(lastError.message);
        if (!canTryNextModel) break;
    }
    throw lastError || new Error('Gemini 请求失败。');
}

function extractJsonFromModelText(text) {
    const cleaned = text.replace(/```json/g, '').replace(/```/g, '').trim();
    try {
        return JSON.parse(cleaned);
    } catch (e) {
        const match = cleaned.match(/\{[\s\S]*\}/);
        if (match) return JSON.parse(match[0]);
        throw new Error('AI 返回内容不是合法 JSON。');
    }
}

function showAIStatus(message, type) {
    const status = document.getElementById('ai-status');
    if (!status) return;
    status.className = `ai-status is-${type}`;
    status.innerText = message;
}

function initAIImageInput() {
    const dropzone = document.getElementById('ai-image-dropzone');
    const input = document.getElementById('ai-image-input');
    if (!dropzone || !input) return;

    dropzone.addEventListener('click', () => input.click());
    input.addEventListener('change', () => {
        if (input.files && input.files[0]) handleAIImageFile(input.files[0]);
        input.value = '';
    });

    dropzone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropzone.classList.add('is-dragging');
    });
    dropzone.addEventListener('dragleave', () => dropzone.classList.remove('is-dragging'));
    dropzone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropzone.classList.remove('is-dragging');
        if (e.dataTransfer.files && e.dataTransfer.files[0]) handleAIImageFile(e.dataTransfer.files[0]);
    });

    document.addEventListener('paste', (e) => {
        const panel = document.getElementById('ai-panel-content');
        if (!panel || panel.style.display === 'none') return;
        const file = Array.from(e.clipboardData?.files || []).find(item => item.type.startsWith('image/'));
        if (file) handleAIImageFile(file);
    });
}

async function handleAIImageFile(file) {
    if (!file.type.startsWith('image/')) {
        showAIStatus('请上传图片文件。', 'error');
        return;
    }
    try {
        showAIStatus('正在读取图片...', 'loading');
        aiSourceImage = await fileToGeminiImage(file);
        document.getElementById('ai-image-name').innerText = file.name || '已读取剪贴板图片';
        const preview = document.getElementById('ai-image-preview');
        const wrap = document.getElementById('ai-image-preview-wrap');
        preview.style.backgroundImage = `url(${aiSourceImage.previewUrl})`;
        preview.style.display = 'block';
        if (wrap) wrap.classList.add('is-visible');
        showAIStatus('图片已载入，点击下方按钮即可识别并匹配填入。', 'success');
    } catch (err) {
        showAIStatus(`图片读取失败：${err.message}`, 'error');
    }
}

function clearAIImage() {
    if (aiSourceImage?.previewUrl) URL.revokeObjectURL(aiSourceImage.previewUrl);
    aiSourceImage = null;
    const preview = document.getElementById('ai-image-preview');
    const wrap = document.getElementById('ai-image-preview-wrap');
    if (preview) {
        preview.style.backgroundImage = '';
        preview.style.display = 'none';
    }
    if (wrap) wrap.classList.remove('is-visible');
    const name = document.getElementById('ai-image-name');
    if (name) name.innerText = '识别图片中文字并自动匹配填入';
    showAIStatus('已删除识别图片。', 'success');
}

function fileToGeminiImage(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onerror = () => reject(new Error('无法读取图片文件。'));
        reader.onload = () => {
            const img = new Image();
            img.onerror = () => reject(new Error('图片格式无法解析。'));
            img.onload = () => {
                const maxSide = 1600;
                const ratio = Math.min(1, maxSide / Math.max(img.naturalWidth, img.naturalHeight));
                const canvas = document.createElement('canvas');
                canvas.width = Math.max(1, Math.round(img.naturalWidth * ratio));
                canvas.height = Math.max(1, Math.round(img.naturalHeight * ratio));
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                const dataUrl = canvas.toDataURL('image/jpeg', 0.86);
                resolve({
                    mimeType: 'image/jpeg',
                    base64: dataUrl.split(',')[1],
                    previewUrl: dataUrl
                });
            };
            img.src = reader.result;
        };
        reader.readAsDataURL(file);
    });
}


// ==========================================
// 7. 历史档案管理
// ==========================================
const VERSION_STORAGE_KEY = 'poster_versions_pro_max';
const LEGACY_SAVE_KEY = 'poster_save_pro_max';
const MAX_SAVED_VERSIONS = 50;
const historyStack = []; let historyIndex = -1;

function cloneSnapshot(value) {
    try {
        return JSON.parse(JSON.stringify(value));
    } catch (e) {
        return value;
    }
}

function getStateSignature(state) {
    return JSON.stringify({
        templateId: state?.templateId,
        html: state?.html,
        poster3GiftLayout: state?.poster3GiftLayout,
        poster2ModuleCount: state?.poster2ModuleCount,
        colors: state?.colors
    });
}

function captureState() {
    if(activeTextElement) activeTextElement.classList.remove('is-active');
    const state = {
        templateId: currentTemplateId,
        html: document.getElementById('poster-content').innerHTML,
        poster3GiftLayout,
        poster2ModuleCount,
        colors: { bg: document.getElementById('color-bg').value, red: document.getElementById('color-accent-red').value, yellow: document.getElementById('color-accent-yellow').value }
    };
    if(activeTextElement) activeTextElement.classList.add('is-active');
    return state;
}

function applyState(state, options = {}) {
    if (!state) return;
    state = cloneSnapshot(state);
    activeTextElement = null;
    document.getElementById('text-empty-state').style.display = 'block';
    document.getElementById('text-active-state').style.display = 'none';

    document.getElementById('poster-content').innerHTML = state.html;
    if (state.poster3GiftLayout) poster3GiftLayout = state.poster3GiftLayout;
    if (state.poster2ModuleCount) poster2ModuleCount = Number(state.poster2ModuleCount) === 3 ? 3 : 2;
    updatePoster3LayoutControls();
    applyPoster3GiftLayout(false);
    updatePoster2ModuleControls();
    applyPoster2ModuleLayout(false);
    if (options.syncSharedGifts !== false) syncSharedGiftDataFromPoster();
    
    document.getElementById('color-bg').value = state.colors.bg;
    document.getElementById('color-accent-red').value = state.colors.red;
    document.getElementById('color-accent-yellow').value = state.colors.yellow;
    
    document.getElementById('hex-bg').innerText = state.colors.bg.toUpperCase();
    document.getElementById('hex-accent-red').innerText = state.colors.red.toUpperCase();
    document.getElementById('hex-accent-yellow').innerText = state.colors.yellow.toUpperCase();
    
    posterContentWrapper.style.setProperty('--main-bg-color', state.colors.bg);
    posterContentWrapper.style.setProperty('--accent-red-color', state.colors.red);
    posterContentWrapper.style.setProperty('--accent-yellow-text', state.colors.yellow);
    updateDerivedColorVariables();
    applyPoster4ShadowColor(posterContent);
    applyAutoLayoutRules();
    
    document.getElementById('btn-undo').disabled = (historyIndex <= 0);
    document.getElementById('btn-redo').disabled = (historyIndex >= historyStack.length - 1);
}

function pushHistory() {
    const s = cloneSnapshot(captureState());
    if (historyIndex >= 0 && getStateSignature(historyStack[historyIndex]) === getStateSignature(s)) return;
    if (historyIndex < historyStack.length - 1) historyStack.splice(historyIndex + 1);
    historyStack.push(s);
    if (historyStack.length > 40) historyStack.shift();
    historyIndex = historyStack.length - 1;
    document.getElementById('btn-undo').disabled = (historyIndex <= 0);
    document.getElementById('btn-redo').disabled = true;
    persistCurrentWorkspaceState();
}

document.getElementById('btn-undo').addEventListener('click', () => {
    if (historyIndex > 0) {
        applyState(historyStack[--historyIndex]);
        persistCurrentWorkspaceState();
    }
});
document.getElementById('btn-redo').addEventListener('click', () => {
    if (historyIndex < historyStack.length - 1) {
        applyState(historyStack[++historyIndex]);
        persistCurrentWorkspaceState();
    }
});

function getSavedVersions() {
    try {
        const versions = JSON.parse(localStorage.getItem(VERSION_STORAGE_KEY) || '[]');
        return Array.isArray(versions) ? versions : [];
    } catch (e) {
        return [];
    }
}

function setSavedVersions(versions) {
    const limitedVersions = versions.slice(0, MAX_SAVED_VERSIONS);
    try {
        localStorage.setItem(VERSION_STORAGE_KEY, JSON.stringify(limitedVersions));
    } catch (e) {
        console.warn('历史版本保存失败，可能是图片数据超过浏览器本地存储限制。', e);
    }
    renderVersionList();
}

function makeVersionName() {
    const customName = document.getElementById('version-name-input')?.value.trim();
    if (customName) return customName;

    const plainTitle = currentTemplateConfig.title.replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]|[\u2600-\u27FF]|\s/g, '');
    return `${plainTitle || '海报'} ${formatVersionTime(new Date())}`;
}

function saveVersion() {
    persistCurrentWorkspaceState();
    const state = cloneSnapshot(captureState());
    const now = new Date();
    const versions = getSavedVersions();
    versions.unshift({
        id: `version_${Date.now()}_${Math.random().toString(16).slice(2)}`,
        name: makeVersionName(),
        templateId: state.templateId,
        templateTitle: currentTemplateConfig.title,
        createdAt: now.toISOString(),
        updatedAt: now.toISOString(),
        workspaceStates: cloneSnapshot(posterWorkspaceStates),
        state
    });

    setSavedVersions(versions);
    const input = document.getElementById('version-name-input');
    if (input) input.value = '';
    showVersionStatus(`已保存版本，当前共 ${Math.min(versions.length, MAX_SAVED_VERSIONS)} 个。`, 'success');
}

function loadVersion(versionId) {
    const version = getSavedVersions().find(item => item.id === versionId);
    if (!version) {
        showVersionStatus('版本不存在或已被删除。', 'error');
        renderVersionList();
        return;
    }

    const doApply = () => {
        if (version.workspaceStates) {
            posterWorkspaceStates = cloneSnapshot(version.workspaceStates);
            saveWorkspaceStates();
        }
        applyState(version.state);
        pushHistory();
        showVersionStatus(`已载入：${version.name}`, 'success');
        toggleVersionPanel(false);
    };

    if (version.state.templateId !== currentTemplateId) {
        loadTemplate(version.state.templateId, { skipPersist: true });
        setTimeout(doApply, 80);
        return;
    }

    doApply();
}

function overwriteVersion(versionId) {
    const versions = getSavedVersions();
    const index = versions.findIndex(item => item.id === versionId);
    if (index < 0) {
        showVersionStatus('版本不存在或已被删除。', 'error');
        renderVersionList();
        return;
    }

    const now = new Date();
    persistCurrentWorkspaceState();
    const currentName = document.getElementById('version-name-input')?.value.trim();
    versions[index] = {
        ...versions[index],
        name: currentName || versions[index].name,
        templateId: currentTemplateId,
        templateTitle: currentTemplateConfig.title,
        updatedAt: now.toISOString(),
        workspaceStates: cloneSnapshot(posterWorkspaceStates),
        state: cloneSnapshot(captureState())
    };

    setSavedVersions(versions);
    showVersionStatus(`已覆盖：${versions[index].name}`, 'success');
}

function deleteVersion(versionId) {
    const versions = getSavedVersions();
    const version = versions.find(item => item.id === versionId);
    setSavedVersions(versions.filter(item => item.id !== versionId));
    showVersionStatus(version ? `已删除：${version.name}` : '版本已删除。', 'success');
}

function toggleVersionPanel(forceOpen) {
    const panel = document.getElementById('version-panel');
    if (!panel) return;

    const shouldOpen = typeof forceOpen === 'boolean' ? forceOpen : !panel.classList.contains('is-open');
    panel.classList.toggle('is-open', shouldOpen);
    if (shouldOpen) renderVersionList();
}

function renderVersionList() {
    const versions = getSavedVersions();
    const count = document.getElementById('version-count');
    const list = document.getElementById('version-list');
    if (count) count.innerText = String(versions.length);
    if (!list) return;

    if (versions.length === 0) {
        list.innerHTML = '<div class="version-empty">暂无保存版本</div>';
        return;
    }

    list.innerHTML = versions.map(version => {
        const title = escapeHtml(version.name);
        const templateTitle = escapeHtml((version.templateTitle || '').replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]|[\u2600-\u27FF]/g, '').trim());
        const created = formatVersionTime(new Date(version.createdAt));
        const updated = formatVersionTime(new Date(version.updatedAt || version.createdAt));
        return `
            <div class="version-item">
                <div class="version-item-main">
                    <div class="version-title">${title}</div>
                    <div class="version-meta">${templateTitle || '海报'} · 创建 ${created}${version.updatedAt && version.updatedAt !== version.createdAt ? ` · 覆盖 ${updated}` : ''}</div>
                </div>
                <div class="version-actions">
                    <button class="version-mini-btn" onclick="loadVersion('${version.id}')">调取</button>
                    <button class="version-mini-btn" onclick="overwriteVersion('${version.id}')">覆盖</button>
                    <button class="version-mini-btn danger" onclick="deleteVersion('${version.id}')">删除</button>
                </div>
            </div>
        `;
    }).join('');
}

function showVersionStatus(message, type) {
    const status = document.getElementById('version-status');
    if (!status) return;
    status.className = `version-status is-${type}`;
    status.innerText = message;
}

function formatVersionTime(date) {
    if (!(date instanceof Date) || Number.isNaN(date.getTime())) return '';
    const pad = value => String(value).padStart(2, '0');
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function escapeHtml(value) {
    return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

function migrateLegacySave() {
    if (localStorage.getItem(VERSION_STORAGE_KEY) || !localStorage.getItem(LEGACY_SAVE_KEY)) return;
    try {
        const state = JSON.parse(localStorage.getItem(LEGACY_SAVE_KEY));
        if (!state || !state.html) return;
        const now = new Date();
        setSavedVersions([{
            id: `version_${Date.now()}_legacy`,
            name: '旧版存档迁移',
            templateId: state.templateId,
            templateTitle: posterTemplates.find(t => t.id === state.templateId)?.title || '海报',
            createdAt: now.toISOString(),
            updatedAt: now.toISOString(),
            state
        }]);
    } catch (e) {}
}

function saveToLocal() {
    saveVersion();
}

function loadFromLocal() {
    toggleVersionPanel(true);
}

function restoreInitialTemplate() {
    if (!currentTemplateConfig) return;

    delete posterWorkspaceStates[currentTemplateId];
    if (currentTemplateId === 'poster_2') poster2ModuleCount = 2;
    if (currentTemplateId === 'poster_1' || currentTemplateId === 'poster_3' || currentTemplateId === 'poster_4') poster3GiftLayout = 4;
    saveWorkspaceStates();

    loadTemplate(currentTemplateId, { skipPersist: true, skipSharedGifts: true });
    if (currentTemplateId === 'poster_1' || currentTemplateId === 'poster_3' || currentTemplateId === 'poster_4') {
        setTimeout(() => syncSharedGiftDataFromPoster(), 80);
    }
    const panelOpen = document.getElementById('version-panel')?.classList.contains('is-open');
    if (panelOpen) showVersionStatus('已复原为当前海报的初始版本。', 'success');
}


// ==========================================
// 8. 渲染导出 (更换底层为 html-to-image 解决大图与排版问题)
// ==========================================
async function downloadPoster() {
    if (activeTextElement) activeTextElement.classList.remove('is-active');
    clearPrizeImageSelection();
    if (document.activeElement) document.activeElement.blur();

    posterContentWrapper.style.width = `${currentTemplateConfig.width}px`;
    posterContentWrapper.style.height = `${currentTemplateConfig.height}px`;
    posterContent.style.width = `${currentTemplateConfig.width}px`;
    posterContent.style.height = `${currentTemplateConfig.height}px`;
    applyAutoLayoutRules();
    updateDerivedColorVariables();
    applyPoster4ShadowColor(posterContent);

    await ensureExportFontsLoaded();
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));

    const plainTitle = currentTemplateConfig.title.replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]|[\u2600-\u27FF]|\s/g, '');
    const width = currentTemplateConfig.width;
    const height = currentTemplateConfig.height;
    const bgColor = getComputedStyle(posterContentWrapper).getPropertyValue('--main-bg-color').trim() || currentTemplateConfig.colors.bg;

    const exportWrapper = document.createElement('div');
    exportWrapper.className = 'poster-content-wrapper';
    exportWrapper.style.cssText = [
        `width:${width}px`,
        `height:${height}px`,
        'position:fixed',
        'left:0',
        'top:0',
        `background:${bgColor}`,
        'overflow:hidden',
        'box-shadow:none',
        'transform:none',
        'z-index:2147483647',
        'pointer-events:none'
    ].join(';');
    exportWrapper.style.setProperty('--main-bg-color', getComputedStyle(posterContentWrapper).getPropertyValue('--main-bg-color').trim());
    exportWrapper.style.setProperty('--accent-red-color', getComputedStyle(posterContentWrapper).getPropertyValue('--accent-red-color').trim());
    exportWrapper.style.setProperty('--accent-red-shadow', getComputedStyle(posterContentWrapper).getPropertyValue('--accent-red-shadow').trim());
    exportWrapper.style.setProperty('--accent-yellow-text', getComputedStyle(posterContentWrapper).getPropertyValue('--accent-yellow-text').trim());

    const exportContent = document.createElement('div');
    exportContent.style.cssText = `position:absolute;left:0;top:0;width:${width}px;height:${height}px;transform:none;`;
    exportContent.innerHTML = posterContent.innerHTML;
    applyPoster4ShadowColor(exportContent);
    exportWrapper.appendChild(exportContent);
    document.body.appendChild(exportWrapper);

    await ensureExportFontsLoaded();
    await waitForExportImages(exportWrapper);
    prepareExportClone(exportWrapper);
    await prepareExportImages(exportWrapper);
    await waitForExportImages(exportWrapper);

    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));

    try {
        const dataUrl = await renderExportNodeToJpeg(exportWrapper, width, height, bgColor);

        const link = document.createElement('a');
        link.download = `${plainTitle}_${Date.now()}.jpg`;
        link.href = dataUrl;
        link.click();
    } catch (err) {
        console.error('导出失败', err);
        alert(`渲染出错：${err?.message || '请检查是否有跨域图片或过大的图片。'}`);
    } finally {
        exportWrapper.remove();
    }
}

async function renderExportNodeToJpeg(node, width, height, bgColor) {
    try {
        if (!window.html2canvas) {
            throw new Error('html2canvas 未加载');
        }
        const canvas = await window.html2canvas(node, {
            scale: 1,
            width,
            height,
            windowWidth: width,
            windowHeight: height,
            scrollX: 0,
            scrollY: 0,
            x: 0,
            y: 0,
            useCORS: true,
            backgroundColor: bgColor,
            logging: false
        });
        return canvas.toDataURL('image/jpeg', 0.95);
    } catch (primaryErr) {
        console.warn('html2canvas 导出失败，尝试备用 html-to-image。', primaryErr);
        if (!window.htmlToImage?.toJpeg) throw primaryErr;

        return await window.htmlToImage.toJpeg(node, {
            quality: 0.95,
            pixelRatio: 1,
            width: width,
            height: height,
            backgroundColor: bgColor,
            style: {
                transform: 'none',
                margin: '0'
            }
        });
    }
}

async function ensureExportFontsLoaded() {
    if (!document.fonts?.load) return;
    const weights = [100, 200, 300, 400, 500, 600, 700, 800, 900];
    const samples = ['火花思维', '5830元', '福利活动'];
    await Promise.all(weights.flatMap(weight => (
        samples.map(sample => document.fonts.load(`${weight} 120px MiSans`, sample).catch(() => null))
    )));
    await document.fonts.ready;
}

function waitForExportImages(root) {
    const images = Array.from(root.querySelectorAll('img'));
    if (!images.length) return Promise.resolve();

    return Promise.all(images.map(waitForSingleImage));
}

function waitForSingleImage(img) {
    if (img.complete && img.naturalWidth) return Promise.resolve();
    return new Promise(resolve => {
        img.onload = resolve;
        img.onerror = resolve;
        setTimeout(resolve, 1800);
    });
}

async function prepareExportImages(root) {
    const images = Array.from(root.querySelectorAll('img'));
    for (const img of images) {
        const src = img.getAttribute('src') || '';
        const resolvedSrc = img.currentSrc || img.src || src;
        if (src.includes('liwu.svg') || resolvedSrc.includes('liwu.svg')) {
            img.src = LIWU_ICON_DATA_URL;
            await waitForSingleImage(img);
            continue;
        }
        if (img.classList.contains('uploaded-img')) {
            await rasterizeUploadedImageForExport(img);
        }
    }
}

async function rasterizeUploadedImageForExport(img) {
    await waitForSingleImage(img);

    const naturalWidth = img.naturalWidth || parseFloat(img.style.width) || 0;
    const naturalHeight = img.naturalHeight || parseFloat(img.style.height) || 0;
    if (!naturalWidth || !naturalHeight) return;

    if (!img.style.width) img.style.width = `${naturalWidth}px`;
    if (!img.style.height) img.style.height = `${naturalHeight}px`;

    const scale = Math.min(1, EXPORT_IMAGE_MAX_SIDE / Math.max(naturalWidth, naturalHeight));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(naturalHeight * scale));

    try {
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        img.src = canvas.toDataURL('image/png');
        await waitForSingleImage(img);
    } catch (err) {
        console.warn('导出图片安全转换失败，保留原图继续导出。', err);
    }
}

function prepareExportClone(root) {
    fixGiftExportBackground(root);
    fixPoster2ExportBackground(root);
    fixPoster1DailyPriceExport(root);
    normalizeExportUploadedImages(root);
    freezeExportTextStyles(root);

    root.querySelectorAll('[contenteditable="true"]').forEach(node => {
        node.classList.remove('is-active');
        node.removeAttribute('contenteditable');
        node.style.borderColor = 'transparent';
        node.style.backgroundColor = 'transparent';
        node.style.boxShadow = 'none';
        node.style.outline = 'none';
    });
    root.querySelectorAll('.uploaded-img').forEach(node => node.classList.remove('is-selected'));
    root.querySelectorAll('.upload-zone').forEach(zone => {
        zone.style.border = 'none';
        zone.style.background = 'transparent';
        zone.style.backgroundColor = 'transparent';
        zone.style.outline = 'none';
    });
    root.querySelectorAll('.upload-placeholder').forEach(node => {
        const zone = node.closest('.upload-zone');
        if (!zone || zone.querySelector('.uploaded-img')) node.style.display = 'none';
    });
}

function freezeExportTextStyles(root) {
    root.querySelectorAll('[contenteditable="true"], .poster3-gift-name, .poster3-gift-price, .poster4-gift-name, .poster4-gift-price').forEach(node => {
        const computed = window.getComputedStyle(node);
        [
            'fontFamily',
            'fontWeight',
            'fontStyle',
            'fontSize',
            'lineHeight',
            'letterSpacing',
            'textAlign',
            'color',
            'textDecoration',
            'webkitTextStroke',
            'webkitTextStrokeColor',
            'webkitTextStrokeWidth',
            'paintOrder',
            'boxSizing',
            'paddingTop',
            'paddingRight',
            'paddingBottom',
            'paddingLeft',
            'marginTop',
            'marginRight',
            'marginBottom',
            'marginLeft',
            'borderTopWidth',
            'borderRightWidth',
            'borderBottomWidth',
            'borderLeftWidth',
            'borderTopStyle',
            'borderRightStyle',
            'borderBottomStyle',
            'borderLeftStyle',
            'borderRadius'
        ].forEach(prop => {
            if (computed[prop]) node.style[prop] = computed[prop];
        });
        node.style.borderColor = 'transparent';
    });
}

function fixPoster1DailyPriceExport(root) {
    if (currentTemplateId !== 'poster_1') return;

    Array.from(root.querySelectorAll('div')).forEach(node => {
        const text = (node.textContent || '').replace(/\s+/g, '');
        const style = node.getAttribute('style') || '';
        const isDailyPriceBadge = text.includes('日常价') && style.includes('rotate(-7deg)') && style.includes('width: 585px');
        if (!isDailyPriceBadge) return;

        node.style.overflow = 'visible';
        node.style.clipPath = 'none';
        node.style.webkitClipPath = 'none';
        node.style.width = '640px';
        node.style.height = '150px';
        node.style.boxSizing = 'border-box';
        node.style.border = '2px solid #ECB56F';
        node.style.outline = 'none';
        node.style.boxShadow = 'none';
    });
}

function normalizeExportUploadedImages(root) {
    root.querySelectorAll('.upload-zone').forEach(zone => {
        const img = zone.querySelector('.uploaded-img');
        if (!img) return;
        if (!isImageVisibleInZone(img, zone)) {
            const scale = parseFloat(img.dataset.scale || '0') || getInitialImageScale(img, zone);
            centerImageInZone(img, zone, scale);
            renderImgTransform(img);
        }
    });
}

function isImageVisibleInZone(img, zone) {
    const scale = parseFloat(img.dataset.scale || '1');
    const x = parseFloat(img.dataset.x || '0');
    const y = parseFloat(img.dataset.y || '0');
    const width = (img.naturalWidth || parseFloat(img.style.width) || 0) * scale;
    const height = (img.naturalHeight || parseFloat(img.style.height) || 0) * scale;
    if (!width || !height) return false;

    const visibleWidth = Math.min(zone.clientWidth, x + width) - Math.max(0, x);
    const visibleHeight = Math.min(zone.clientHeight, y + height) - Math.max(0, y);
    return visibleWidth > zone.clientWidth * 0.18 && visibleHeight > zone.clientHeight * 0.18;
}

function fixGiftExportBackground(root) {
    root.querySelectorAll('.gift-card').forEach(card => {
        card.style.background = '#FFFFFF';
        card.style.backgroundColor = '#FFFFFF';
        card.style.boxShadow = 'none';
        card.style.boxSizing = 'border-box';
        card.style.border = '2px solid #F8E1BD';
        card.style.outline = 'none';
    });

    if (currentTemplateId !== 'poster_1' && currentTemplateId !== 'poster_3') return;

    Array.from(root.querySelectorAll('div')).forEach(node => {
        const style = node.getAttribute('style') || '';
        const isPoster1TopPanel = style.includes('width: 3188px') && style.includes('height: 1072px') && style.includes('top: 629px');
        const isPoster1GiftPanel = style.includes('width: 3188px') && style.includes('height: 1900px') && style.includes('top: 1760px');
        const isPoster1PricePanel = style.includes('width: 2970px') && style.includes('height: 760px');
        const isRulesPanel = style.includes('id="rules-container"') || node.id === 'rules-container';
        if (isPoster1TopPanel || isPoster1GiftPanel) {
            node.style.background = '#FFFFFF';
            node.style.backgroundColor = '#FFFFFF';
            node.style.boxShadow = 'none';
        }
        if (isPoster1PricePanel || isRulesPanel) {
            node.style.background = isRulesPanel ? '#FFF9EE' : '#FFF6E1';
            node.style.backgroundColor = isRulesPanel ? '#FFF9EE' : '#FFF6E1';
        }
    });
}

function fixPoster2ExportBackground(root) {
    if (currentTemplateId !== 'poster_2') return;

    Array.from(root.querySelectorAll('div')).forEach(node => {
        const style = node.getAttribute('style') || '';
        const isMainContentPanel = style.includes('width: 3190px') && style.includes('height: 2907px') && style.includes('top: 1237px');
        const isHeaderPanel = style.includes('width: 3190px') && style.includes('height: 482px') && style.includes('top: 630px');
        if (!isMainContentPanel && !isHeaderPanel) return;

        node.style.background = '#FFFFFF';
        node.style.backgroundColor = '#FFFFFF';
        node.style.opacity = '1';
        node.style.filter = 'none';
        node.style.mixBlendMode = 'normal';
        if (isMainContentPanel) node.style.boxShadow = 'none';
    });
}


// ==========================================
// 9. 窗口启动
// ==========================================
window.addEventListener('resize', autoFitPoster);
window.addEventListener('load', () => {
    initNav();
    loadApiKey();
    initAIImageInput();
    migrateLegacySave();
    renderVersionList();
    loadTemplate(posterTemplates[0].id);
    if (document.fonts) document.fonts.ready.then(applyAutoLayoutRules);
});
