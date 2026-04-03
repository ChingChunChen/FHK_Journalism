
import React, { useState } from 'react';
import { CareerMap } from './components/CareerMap';
import { BookOpenIcon, CameraIcon, ChevronDownIcon, PhoneIcon, FacebookIcon } from './components/icons';

interface QA {
  question: string;
  answer: string;
}

const qaData: QA[] = [
  {
    question: "Q1: 本系課程與一般大學新聞傳播學系有何不同?",
    answer: `<p>本系是<strong class="text-blue-700">全國唯一的國軍軍事院校新聞系</strong>。與一般大學多將傳播領域細分為廣電系、廣告系或行銷系不同，本系課程設計強調「<strong class="text-blue-700">全方位整合</strong>」。我們不僅讓學生多元接觸各種媒體內容的產製（如電視、廣播、網路影音、社群媒體經營等），更將其與公共關係、行銷策略、數據分析緊密結合，實現「從媒體企劃到執行一條龍」的專業能力。</p><br><p>課程除了與民間大學同步的傳播理論與實務技能外，更獨家納入<strong class="text-blue-700">軍事新聞傳播</strong>及<strong class="text-blue-700">軍隊公共事務</strong>等專業課程。為結合部隊實務，本系依循「媒體與傳播匯流」的教學模式，並自108年起，大學部課程區分為「<strong class="text-red-600">公共事務組</strong>」與「<strong class="text-red-600">文宣傳播組</strong>」兩個專業群組，以對應未來部隊如各軍種的政戰幹部、國防部的「軍事新聞處」、「文宣心戰處」，以及軍事媒體單位如「軍聞社」、「青年日報」、「漢聲電台」。</p>`
  },
  {
    question: "Q2: 本系所學的專業技能是什麼？核心能力為何？",
    answer: `<p>本系旨在培養專業軍事傳播人才。為達成此目標，大學部課程架構以下列三大教育目標，發展出五項核心能力：</p>
<ol class="list-decimal list-inside space-y-4 my-3">
  <li>
    <strong class="text-blue-800">培養國軍公共事務工作人才 (如軍事發言人)</strong>
    <ul class="list-disc list-inside ml-4 mt-2 space-y-2">
      <li>
        核心能力：<strong class="font-semibold text-gray-800">危機傳播與公關策略規劃能力</strong>
        <p class="ml-6 text-gray-600 text-sm">相關課程：公共關係與危機傳播、軍隊公共事務、公關新聞稿與企劃寫作、記者會與媒體新聞發布實務、政治傳播等。</p>
      </li>
      <li>
        核心能力：<strong class="font-semibold text-gray-800">整合行銷傳播企劃與執行能力</strong>
        <p class="ml-6 text-gray-600 text-sm">相關課程：整合行銷傳播、廣告學、說服傳播、公共政策與數位行銷、市場調查與問卷設計等。</p>
      </li>
    </ul>
  </li>
  <li>
    <strong class="text-blue-800">培育國軍心戰文宣工作人才 (如政戰官)</strong>
    <ul class="list-disc list-inside ml-4 mt-2 space-y-2">
      <li>
        核心能力：<strong class="font-semibold text-gray-800">圖文與影視傳播創作與企畫執行能力</strong>
        <p class="ml-6 text-gray-600 text-sm">相關課程：攝影實務與應用、電視理論與實務、廣播理論與實務、多媒體創意開發與製作、電視企劃與寫作、廣播企劃與寫作、視覺傳播、初階數位排版編輯、數位攝影等。</p>
      </li>
       <li>
        核心能力：<strong class="font-semibold text-gray-800">溝通表達、多元視角、創新實踐能力</strong>
        <p class="ml-6 text-gray-600 text-sm">相關課程：領導與說話技巧、公共事務與人際溝通、媒體心理學、傳播科技與社會、視覺傳播、影視批評等。</p>
      </li>
    </ul>
  </li>
  <li>
    <strong class="text-blue-800">訓練國軍新聞實務工作人才 (如軍事記者)</strong>
     <ul class="list-disc list-inside ml-4 mt-2 space-y-2">
      <li>
        核心能力：<strong class="font-semibold text-gray-800">數位匯流之新聞編採能力</strong>
        <p class="ml-6 text-gray-600 text-sm">相關課程：採訪寫作、媒介實習、數位媒體新聞實作、電視新聞採編、廣播新聞採編、新聞紀錄片製作、資料科學與數位敘事等。</p>
      </li>
    </ul>
  </li>
</ol>
<p class="mt-4"><strong class="text-red-600">新時代媒體技能：</strong>此外，課程亦涵蓋多項新興傳播科技，包括：多媒體(含社群媒體)平台經營管理、<strong class="text-red-600">Podcast 軍事運用與實作</strong>、<strong class="text-red-600">人工智慧與媒體應用</strong>(如:人工智慧與媒體應用基礎、人工智慧與影音內容產製創作、人工智慧與資料新聞學)、以及<strong class="text-red-600">數據分析</strong>(如:資料科學與數位敘事、市場調査與問卷設計、網路民意分析實務)。</p>`
  },
  {
    question: "Q3: 系上的專業設施與設備有哪些？",
    answer: `<p>本系擁有完善的專業傳播設施，供學生實務操作使用，包含：</p><ul class="list-disc list-inside space-y-2 mt-3"><li><strong class="text-blue-700">虛擬攝影棚</strong></li><li><strong class="text-blue-700">新聞導播室</strong></li><li><strong class="text-blue-700">復興崗廣播電台</strong></li><li>影音編採教室</li><li><strong class="text-blue-700">生理實驗教室</strong></li><li>多媒體製作中心 (包含攝影棚、副控室、非線性系統剪接室等)</li></ul>`
  },
  {
    question: "Q4: 在學期間有實習機會嗎？",
    answer: `<p>是的。本系強調理論與實務並重，實習是重要的環節：</p><ol class="list-decimal list-inside space-y-2 mt-3"><li><strong>校內實習：</strong> 大三至大四學生必須修習長達<strong class="text-red-600">一學年半</strong>的「媒介實習」課程，課程分為平面、廣播、電視及網路媒體組。</li><li><strong>校外實習：</strong> 課程安排為期<strong class="text-red-600">一個月</strong>至校外媒體實習。實習單位包含軍事新聞媒體（如<strong class="text-blue-700">軍聞社、青年日報</strong>）或民間媒體與公關行銷單位（如<strong class="text-blue-700">華視、聯合報</strong>）。</li><li><strong>校外參訪：</strong> 平時亦鼓勵學生至校外媒體單位（如TVBS電視台）或行銷公司參訪。</li></ol>`
  },
  {
    question: "Q5: 本系學生畢業後會從事甚麼工作？職涯發展為何？",
    answer: `<p>本系學生<strong class="text-red-600">畢業即就業</strong>，保障<strong class="text-red-600">100%就業</strong>。</p>
    <ul class="list-disc list-inside space-y-3 mt-3">
        <li><strong>起薪：</strong> 畢業任官（少尉）起薪為 <strong class="text-red-600">58,500元</strong>，並將依照分發單位及所任職務，核發額外加給。每年另有年終工作獎金與考績獎金，合計最高可達 <strong class="text-red-600">2.5 個月</strong>。</li>
        <li><strong>試算範例：</strong>
            <div class="mt-2 p-4 bg-gray-50 border-l-4 border-blue-300 rounded-r-lg">
                <p>以一名在陸軍第一類型戰鬥部隊服務的少尉輔導長（佔連級中尉主管職）為例，其每月薪資（應領）包含 58,500元（本薪）+ 4,320元（主管職務加給）+ 12,000元（戰鬥部隊加給），合計每月薪資可達 <strong class="text-red-600">74,820元</strong>。若以其薪俸總額計算，<strong class="text-red-600">年薪約105萬元</strong>。</p>
                <p class="text-xs text-gray-500 mt-2">（註：此為應領薪資，尚未扣除軍保費、退撫基金、健保費、伙食費及所得稅等費用。）</p>
            </div>
        </li>
        <li><strong>服役年限：</strong> 本系軍費生學生畢業任官，自任官之日起服常備軍官現役最少年限 <strong class="text-red-600">10年</strong>。</li>
        <li><strong>分發單位：</strong> 畢業生可於陸、海、空軍各軍種歷練政戰幹部，或派任至國軍媒體單位、政戰專業部隊、國防部發言人體系與文宣心戰等職位。例如：
            <ul class="list-decimal list-inside ml-4 mt-2 text-gray-600">
                <li>國防部軍事新聞處、文宣心戰處</li>
                <li>軍聞社</li>
                <li>青年日報</li>
                <li>漢聲電台</li>
                <li>各軍司令部公共事務組或文宣心戰組</li>
            </ul>
        </li>
        <li><strong>職涯路徑：</strong> 畢業後的職涯發展規劃大致如下 (<strong class="text-blue-700">詳見下方更新之職涯藍圖</strong>)。
            <ul class="list-decimal list-inside ml-4 mt-2 text-gray-600">
                <li><strong class="text-gray-800">1至4年 (少尉/中尉)：</strong> 擔任排長、輔導長。</li>
                <li><strong class="text-gray-800">4至8年 (上尉)：</strong> 擔任政戰官、新聞官、心戰官。</li>
                <li><strong class="text-gray-800">8至12年 (少校)：</strong> 擔任營輔導長、政戰官、新聞官、心戰官。</li>
                <li><strong class="text-gray-800">12年至22年 (中校/上校)：</strong> 擔任旅處長、政戰參謀官、旅政戰主任、公共事務組長、文宣心戰組長等領導職務。</li>
                <li><strong class="text-gray-800">22年以上 (少將/中將)：</strong>擔任軍團/指揮部政戰主任、司令部政戰主任、國防部高階幕僚主管、軍事發言人等高階領導職務。</li>
            </ul>
        </li>
    </ul>`
  },
  {
    question: "Q6: 系上所學是否能運用至部隊？",
    answer: `<p><strong class="text-red-600">絕對可以。</strong>本系是全國唯一的國軍軍事院校新聞系，設立的宗旨在於培養專業軍事傳播人才。</p><br><p>本系的課程設計與部隊的實際組織架構是相對應的。課程內容如「<strong class="text-blue-700">軍隊公共事務</strong>」、「<strong class="text-blue-700">公共事務與數據思維</strong>」、「<strong class="text-blue-700">數位攝影</strong>」、「<strong class="text-blue-700">Podcast軍事運用與實作</strong>」、「<strong class="text-blue-700">人工智慧與影音內容產製實作</strong>」等，皆是為部隊實務而設計，<strong class="text-red-600">學用合一</strong>，是部隊不可缺的專業人才。</p>`
  },
  {
    question: "Q7: 大學畢業後能繼續進修嗎？",
    answer: `<p><strong class="text-blue-700">可以。</strong>本系畢業學生有良好的進修管道，可依個人意願報考<strong class="text-blue-700">碩士班、博士班</strong>，或進修第二外語。</p><br><p>在碩士進修方面，提供國內研究所管道，建議優先就讀<strong class="text-red-600">本系碩士班</strong>。至於博士班進修，本系主要循「<strong class="text-blue-700">師資培育</strong>」管道，推薦報考國外研究所為主。</p>`
  },
  {
    question: "Q8: 就讀本系有哪些福利待遇或獎學金？",
    answer: `<p>本系學生享有「<strong class="text-red-600">就學即就業</strong>」的保障。</p><ul class="list-disc list-inside space-y-2 mt-3"><li><strong>在學福利：</strong> 在學期間，<strong class="text-blue-700">學雜費、食宿、服裝等費用均由學校提供</strong>，並且每個月享有 <strong class="text-blue-700">16,834元的生活津貼</strong>。</li><li><strong>畢業待遇：</strong> 畢業後<strong class="text-red-600">100%就業</strong>，少尉任官起薪 <strong class="text-red-600">58,500元</strong>，並享有軍公教相關福利及眷屬優待（如醫療減免、水電減費等）。</li><li><strong>高額獎學金：</strong> 本系提供多元的獎學金申請，例如：<ul class="list-decimal list-inside ml-4 mt-2"><li>天河文教基金會獎學金 (<strong class="text-blue-700">$50,000</strong>)</li><li>聯合報王惕吾先生新聞獎學金 (<strong class="text-blue-700">$20,000</strong>)</li><li>中央通訊社陳博生先生新聞獎學金 ($10,000)</li><li>文經銘先生獎學金 ($10,000)</li><li>系友會獎學金 ($5,000)</li><li>華視文化教育基金會 ($5,000)</li><li>晨光獎學金 ($5,000)</li><li>花木蘭獎學金 ($4,000)</li></ul></li></ul>`
  },
  {
    question: "Q9: 請問新聞系希望招收什麼樣特質的學生？",
    answer: `<p>我們在尋找三種特質的人才：</p><ol class="list-decimal list-inside space-y-2 mt-3"><li><strong class="text-blue-700">擅長的溝通者：</strong>愛分享、愛寫作、愛拍影片的意見領袖。</li><li><strong class="text-blue-700">懷抱理想的行動派：</strong>有正義感，想做有意義工作的熱血青年。</li><li><strong class="text-blue-700">尋求挑戰的領導者：</strong>不怕磨練，想讓自己更自律、更強大的未來領袖。</li></ol>`
  },
  {
    question: "Q10: 請問服滿最低年限（10年）退伍後，未來在民間的職涯發展為何？",
    answer: `<p>本系畢業生在軍旅生涯結束後，憑藉紮實的專業訓練，在民間職場仍極具競爭力。本系課程設計強調「<strong class="text-blue-700">全方位整合</strong>」，且與民間大學傳播理論與實務技能同步，所學可無縫接軌民間產業：</p>
    <ul class="list-disc list-inside space-y-3 mt-3">
        <li><strong class="text-gray-800">企業公關與行銷企劃：</strong> 課程具備「<strong class="text-blue-700">公共事務</strong>」專業，包含危機傳播與公關策略、整合行銷傳播 及數位行銷 等能力，可投身企業擔任<strong class="text-red-600">發言人、公關或行銷企劃</strong>。在學期間亦有機會至民間公關行銷單位實習。</li>
        <li><strong class="text-gray-800">影音製作與創意產業：</strong> 課程涵蓋圖文與影視傳播創作，如攝影、電視、廣播實務 及多媒體創意開發，可從事<strong class="text-red-600">影音製作、廣告創意或社群媒體經營</strong>。</li>
        <li><strong class="text-gray-800">新聞媒體從業人員：</strong> 具備「<strong class="text-blue-700">數位匯流之新聞編採能力</strong>」，並有校外媒體（如聯合報、華視）實習經驗，可轉任<strong class="text-red-600">新聞記者或編輯</strong>。</li>
        <li><strong class="text-gray-800">數據分析師與市場研究：</strong> 課程涵蓋數據分析、資料科學與數位敘事、市場調查與問卷設計 及 網路民意分析實務，可從事<strong class="text-red-600">數據分析師、民意調查或市場研究</strong>等工作，符合業界對數據洞察的需求。</li>
    </ul>`
  }
];

const awardsData = [
    "2025 後備金環獎 攝影類優選【捍衛領空・捨我其誰】",
    "2025 IPA 評選入圍【Night Training】",
    "2025 IPA 評選入圍【Wings of Duty】",
    "2024 LEXUS MY FILM短影片入圍",
    "2024 國軍文藝金像獎 創意短片銀像獎【全時守候】",
    "2024 國軍文藝金像獎 多媒體類軍聞報導項優選【軍犬的搖籃】",
    "2023 國軍文藝金像獎 形象廣告金像獎【就讓我們一起往前】",
    "2023 國軍文藝金像獎 多媒體類軍聞報導項銀像獎【泰北忠魂】",
    "2023 後備金環獎 形象廣告優選【日常】",
    "2023 第6屆「eye臺灣win兩岸」短片優選【越來越eye妳】",
    "2022 潮台灣短片競賽 首獎【像天空一樣】",
    "2022 國軍文藝金像獎 形象廣告金像獎【像天空一樣】",
    "2022 國軍文藝金像獎 多媒體類軍聞報導項優選",
    "2021 國軍文藝金像獎 形象廣告類金像獎【我的軍裝・我的榮耀】",
    "2021 Olympus全國攝影大賽 金獎【Guardian】",
    "2020 倫敦LICC倫敦設計大獎【放手去做】",
    "2019 IPA 榮譽提名【Guardian】",
    "2019 IPA 銅牌獎【Sky Guardian】",
    "2019 國軍文藝金像獎 報導文學優選【42.195】",
    "2019 後備金環獎 攝影類金環獎【榮耀臉譜】",
    "2018 PX3 銀牌獎【On the way】",
    "2018 IPA 榮譽獎【On the way】",
    "2017 國軍文藝金像獎 攝影類銅像獎【勇橄】",
    "2017 國軍文藝金像獎 動畫短片類金像獎"
];

const QAItem: React.FC<{ qa: QA; index: number }> = ({ qa, index }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-gray-200 rounded-lg shadow-sm overflow-hidden mb-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full flex justify-between items-center p-5 text-left text-lg font-bold text-blue-800 bg-white cursor-pointer transition-colors duration-300 hover:bg-blue-50 ${isOpen ? 'bg-blue-50' : ''}`}
        aria-expanded={isOpen}
      >
        <span className="pr-4">{qa.question}</span>
        <ChevronDownIcon className={`w-5 h-5 text-blue-600 transition-transform duration-300 flex-shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <div
        style={{
          display: 'grid',
          gridTemplateRows: isOpen ? '1fr' : '0fr',
          transition: 'grid-template-rows 0.5s ease-in-out'
        }}
      >
        <div className="overflow-hidden">
          <div className="p-6 bg-white border-t border-gray-200 text-gray-700 leading-relaxed"
               dangerouslySetInnerHTML={{ __html: qa.answer }}
          />
        </div>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <div className="antialiased text-gray-800">
      <header className="bg-blue-900 text-white py-12 md:py-16 text-center">
        <h1 className="text-3xl md:text-5xl font-black mb-2">
          國防大學政戰學院 <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-yellow-500">新聞學系</span>
        </h1>
        <h2 className="text-2xl md:text-3xl font-bold text-gray-100">
          招生 Q&A 問答專區
        </h2>
        <p className="mt-4 text-lg text-blue-200">為你解答所有疑惑，看見最亮的未來！</p>
      </header>

      <main className="py-16 md:py-24">
        <div className="container mx-auto px-6 max-w-3xl">
          {qaData.map((qa, index) => (
            <QAItem key={index} qa={qa} index={index} />
          ))}
        </div>
      </main>

      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-6 max-w-6xl">
            <h2 className="text-3xl md:text-4xl font-black text-center mb-4 text-blue-900">學用合一：你的未來，國家挺你！</h2>
            <p className="text-lg md:text-xl text-center text-gray-700 mb-12">我們培養的專業，100% 對應部隊的實際需求。</p>
            
            <CareerMap />
            
            <div className="mt-20">
                <h3 className="text-2xl font-bold text-center text-gray-800 mb-12">系友卓越發展：晉升的快車道</h3>
                <div className="grid md:grid-cols-2 gap-8">
                    <div className="bg-gray-50 rounded-lg shadow-lg overflow-hidden border border-gray-200">
                        <div className="p-6 md:p-8">
                            <h4 className="text-xl font-bold text-blue-800 mb-3">傳播力 = 領導力</h4>
                            <p className="text-gray-700">
                                誰說新聞系只能當記者？本系畢業系友，憑藉卓越的溝通、協調與危機處理能力，站上國家軍事決策核心。
                            </p>
                            <ul className="mt-4 space-y-2 font-medium">
                                <li><strong className="text-black">史順文 中將 (系友)：</strong> 歷練國防部發言人，現任政戰局長。</li>
                                <li><strong className="text-black">孫立方 中將 (系友)：</strong> 歷練軍聞社社長、國防部發言人，現任國防部政務辦公室主任。</li>
                            </ul>
                        </div>
                    </div>
                    <div className="bg-gray-50 rounded-lg shadow-lg overflow-hidden border border-gray-200">
                        <div className="p-6 md:p-8">
                            <h4 className="text-xl font-bold text-amber-700 mb-3">專業力 = 世界級</h4>
                            <p className="text-gray-700 mb-4">
                                系友<strong className="text-black">陳軍均</strong>記者，在軍聞社服務期間，以鏡頭讓世界看見國軍。他將在校所學的攝影與新聞專業發揮到極致，榮獲多項國內外大獎：
                            </p>
                            <div className="max-h-60 overflow-y-auto pr-3">
                                <ul className="text-sm text-gray-800 space-y-2">
                                    {awardsData.map((award, index) => (
                                      <li key={index}>{award}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-6 max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-black text-center mb-12 text-blue-900">了解更多</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <a href="https://www.facebook.com/FHK.NDU.ROC?locale=zh_TW" target="_blank" rel="noopener noreferrer" className="block p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 text-center flex flex-col items-center">
              <div className="flex items-center justify-center mb-4 w-16 h-16 rounded-full bg-blue-100">
                  <FacebookIcon className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="font-bold text-lg text-blue-800 mb-2">政戰學院臉書粉絲專頁</h3>
              <p className="text-gray-600 text-sm flex-grow">了解學校生活大小事</p>
            </a>
            <a href="https://www.fhk.ndu.edu.tw/" target="_blank" rel="noopener noreferrer" className="block p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 text-center flex flex-col items-center">
              <div className="flex items-center justify-center mb-4 w-16 h-16 rounded-full bg-blue-100">
                  <BookOpenIcon className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="font-bold text-lg text-blue-800 mb-2">新聞學系官網</h3>
              <p className="text-gray-600 text-sm flex-grow">請點擊新聞學系，了解更多課程、師資介紹</p>
            </a>
            <a href="https://lin.ee/VuEQgd5" target="_blank" rel="noopener noreferrer" className="block p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 text-center flex flex-col items-center">
              <div className="flex items-center justify-center mb-4 w-16 h-16 rounded-full bg-green-100">
                  <PhoneIcon className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="font-bold text-lg text-green-800 mb-2">官方LINE諮詢</h3>
              <p className="text-gray-600 text-sm flex-grow">高三考生可加入官方LINE諮詢</p>
            </a>
            <a href="https://www.instagram.com/fhkjournalism/" target="_blank" rel="noopener noreferrer" className="block p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 text-center flex flex-col items-center">
              <div className="flex items-center justify-center mb-4 w-16 h-16 rounded-full bg-pink-100">
                  <CameraIcon className="w-8 h-8 text-pink-600" />
              </div>
              <h3 className="font-bold text-lg text-pink-800 mb-2">新聞系IG</h3>
              <p className="text-gray-600 text-sm flex-grow">瞭解新聞系學生生活</p>
            </a>
          </div>
        </div>
      </section>

      <footer className="bg-blue-900 text-blue-200 p-8 text-center">
        <p>國防大學政治作戰學院 新聞學系</p>
        <p className="text-sm opacity-75 mt-2">本網站為招生網站，考試相關資訊以國防部簡章為準。</p>
        <div className="mt-4 text-sm opacity-90 space-y-1">
          <p>學系相關問題：<a href="tel:02-2892-1461" className="hover:underline">02-2892-1461</a> 新聞學系 鍾助教</p>
          <p>報考及生活管理相關問題：<a href="tel:0932490006" className="hover:underline">0932-490-006</a> 林上尉</p>
        </div>
      </footer>
    </div>
  );
}
