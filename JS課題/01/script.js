  // js課題① 下記問題のJSを実装して下さい

  // 第1問 ロードから5秒後にQ1の要素の文字サイズを30pxにせよ。
 // window.addEventListener('DOMContentLoaded', function(){
  // 5秒後に実行
  //setTimeout(() => {
    //console.log("Execution 5sec"); // Execution 5sec
    //class="u-mbm btn"の要素の文字サイズを30pxにする
    //function fsChangeSmall(){
    //var fs = document.getElementById("u-mbn btn");
    //fs.style.fontSize = "30px";
//}
  //}, 5000);
  //});


  //Gemini
  // setTimeOut関数を使って、5000ミリ秒(5秒)後に　changeFontSize関数を実行
  // 2025/11/12ここがうまくいってない
  setTimeout(changeFontSize,5000);
  // setTimeoutが正しく成功しているかコンソールを出してみる
  // 呼び出し成功
  setTimeout(function(){console.log("5秒経過しました")},5000);
  // function をしたにしてみる？


  function changeFontSize(){
  //var changeFontSize(){ これではうまくいかなかった
    //console.log("changeFontSize呼び出し成功")
    //IDがQ1の要素を取得
    const qElement = document.getElementById("q1");
    //var qElement = document.getElementById("q1");
    //スタイルを変更
    qElement.style.fontSize = "30px";
  }




  // 2025/11/12 三宅さんの講義
  // 1アクションずつ成功しているか見ていく
  // １・５秒後になっているか
  // ２・functionがちゃんと呼び出されているか
  // ３・処理内容（function内）は正しいか
  // コンソールで変数の中を見て確認していく



  // 第2問 Q2の要素をクリックしたら背景色を赤、文字色を黒にせよ。
function chgColor()
{
  if(document.getElementById)
  {
  document.getElementById("q2").style.backgroundColor = "red"; //背景色を赤にする
  document.getElementById("q2").style.color = "black"; //文字色を黒にする
    }
}

  // 第3問 Q3の要素をクリックしたら文字色を赤にし、その状態でもう一度クリックすると元に戻るようにせよ。
  //クリックに変数？フラグ？をもたせる？判定する？
  //うまくいかなかった
  //トグルボタン？？？
  //Q2を参考にすると、もしかしてもう一段if判定がいる？？？
  //Gemini 現在の文字色を取得して判定
document.addEventListener('DOMContentLoaded', function() {
  //20251103三宅さん、ここでデフォルトカラーを取得するといい
  const element = document.getElementById('q3');
  const defaultColor = element.style.color;

  if (element) {
    // クリック前の元の色（CSSのwhite）を保持
    //この書き方ではHTML既定の文字色blackが取得されてしまう
    //const defaultColor = element.style.color || 'initial';

    element.addEventListener('click', function() {
      // 現在の文字色を取得
      const currentColor = this.style.color;

      if (currentColor === 'red') {
        // 現在の色が赤なら、元の色に戻す
        //this.style.color = defaultColor;
        //ここがblackになってしまう
        //this.style.color = 'white';
        this.style.color = defaultColor;
      } else {
        // 現在の色が赤でなければ、赤にする
        this.style.color = 'red';
      }
    });
  }
});

/*HTMLのスタイルyのデフォルトで文字色blackっではなくCSSの既定デフォルトを取得するには
// JavaScript
document.addEventListener('DOMContentLoaded', function() {
  const element = document.getElementById('myElement');

  if (element) {
    element.addEventListener('click', function() {
      // default-text クラスを削除し、red-text クラスを追加する
      this.classList.toggle('default-text');
      this.classList.toggle('red-text');
    });
  }
});



/*
  function chgColor2(){
    //var flag = true;
    //現在の文字色を取得
    const textElement = document.getElementById('text');
    const button = document.getElementById('colorToggleButton');

    button.addEventListener('click', function() {
      // 現在の文字色を取得
      const currentColor = textElement.style.color;

    //取得する内容を改変してみたがエラー
    //const currentColor = getElementById("q3").style.color;
    //2025/11/14 Gemini回答をもとに改変
    const currentColor =  this.style.color;
    //if(document.getElementById)
    //{
      //if(flag===true) {
      if(currentColor === 'white'){
        console.log('trueです。');
        document.getElementById("q3").style.color = "red"; //文字色を黒にする
        //flag = false;
      } else {
        console.log('falseです。');
        document.getElementById("q3").style.color = "white"; //文字色を元にもどす（白）
        //flag = true;
      }
    //}
  }


//トグルのメモ  
const button = document.querySelector('button');
button.addEventListener('click', toggleModes);

function toggleModes() {
  document.body.classList.toggle('dark-mode');
}



//メモ ativeのCSS
/*<style>
.active {
background-color: red;
color: white;}
</style>

<script>
$("button").click(function () {
$("button").removeClass('active');
$(this).addClass('active');
});
</script>



「toggle」を使用すれば、クリックするごとに色を切り替えることもできます。
<style>
    .foo{
        background-color: #3fb811; 
    }
</style>

<button id="main">変更</button>

<script>

document.getElementById('main').onclick = function () {
    this.classList.toggle('foo');
};

</script>



//CSS の基本を利用して戻したり？
btn.addEventListener('click', () => {
  // bodyにクラス名を付ける、または外す
  document.body.classList.toggle('black');
});*/


// 第4問 Q4の要素をクリックしたらこの要素の前後とこの要素内の前後に<p>テキスト</p>を挿入せよ。
//DOM操作
//クリック判定
//挿入
//要素の前後
//要素内
/*function addP(){
//document.addEventListener('DOMContentLoaded', function() {

  // 対象要素を取得
  let target = document.getElementById('q4');

  // 親要素と基準となる子要素を取得
  let parent = document.getElementById('u-mbm btn');
  let referenceChild = document.getElementById('q4');

  // 新しい要素を作成
  let beforeElement = document.createElement('p');
  beforeElement.textContent = 'テキスト';

  //addElementでまとめられそう
  let afterElement = document.createElement('p');
  afterElement.textContent = 'テキスト';

  // 前後に挿入
  // ここが古いブラウザなので反映されない
  //target.before(beforeElement);
  //target.after(afterElement);
  //要素のあとに挿入を使う？
  //q3の後
  //insertBeforeがカギ
  //エラー
//  parent.insertBefore(newElement, target);
  //q4の後
  //insertAfterはない
  //parent.insertAfter(afterlement, target);
  // 子要素１への参照を取得
  var q3 = document.getElementById("q3");
//  parent.insertBefore(newElement, q3.nextSibling);

// ----------------------------
// 追加する要素を作成します
// ----------------------------
/*var newElement = document.createElement("p"); // p要素作成
var newContent = document.createTextNode("子要素２"); // テキストノードを作成
newElement.appendChild(newContent); // p要素にテキストノードを追加
newElement.setAttribute("id","child-p2"); // p要素にidを設定
 
// ----------------------------
// 子要素３の前に追加します
// ----------------------------
// 親要素（div）への参照を取得
var parentDiv = document.getElementById("parent-div");
 
// 子要素３への参照を取得
var childP3 = document.getElementById("child-p3");
 
// 追加
parentDiv.insertBefore(newElement, childP3);
*/




//2025/11/17 うなくいっていたはずの要素内に追加のこの箇所がうまくいかなくなった
  // 挿入
//  parent.insertBefore(newElement, referenceChild);
//});




//2025/11/17 gemini
//うまくいっっている
// 第4問 Q4の要素をクリックしたらこの要素の前後とこの要素内の前後に<p>テキスト</p>を挿入せよ。
function addP() {
    // ターゲット要素を取得
    const target = document.getElementById('q4');
    
    // 対象要素が見つからなければ処理を終了
    if (!target) {
        console.error("ID 'q4' の要素が見つかりませんでした。");
        return;
    }

    // クリックイベントリスナーを設定
    target.addEventListener('click', function() {
        // 既に挿入済みの場合は重複を避けるために処理をスキップしても良いが、ここでは毎回挿入するものとする

        // ----------------------------------------------------
        // 1. 要素の前後（外部）に <p>テキスト</p> を挿入
        // ----------------------------------------------------
        
        // 親要素を取得 (parentNodeで直接取得するのが最も確実)
        const parent = target.parentNode;
        if (!parent) return;

        // 新しい <p> 要素を作成 (前後に挿入用)
        const pBefore = document.createElement('p');
        pBefore.textContent = '要素の直前に追加されたテキスト';
        pBefore.style.backgroundColor = '#d1e7dd'; // 見やすくするためのスタイル

        const pAfter = document.createElement('p');
        pAfter.textContent = '要素の直後に追加されたテキスト';
        pAfter.style.backgroundColor = '#f8d7da'; // 見やすくするためのスタイル

        // A. 前に挿入: insertBefore(追加する要素, 基準となる要素)
        parent.insertBefore(pBefore, target);

        // B. 後ろに挿入: insertBefore(追加する要素, 基準となる要素の次の兄弟要素)
        // 基準要素の次の兄弟要素 (target.nextSibling) を取得
        parent.insertBefore(pAfter, target.nextElementSibling);
        // target.nextElementSibling が null の場合は、親要素の最後に pAfter が追加される

        // ----------------------------------------------------
        // 2. 要素内（内部）の前後に <p>テキスト</p> を挿入
        // ----------------------------------------------------

        // 新しい <p> 要素を作成 (要素内挿入用)
        const pInternalBefore = document.createElement('p');
        pInternalBefore.textContent = '要素内の先頭に追加されたテキスト';
        pInternalBefore.style.color = 'green';
        
        const pInternalAfter = document.createElement('p');
        pInternalAfter.textContent = '要素内の末尾に追加されたテキスト';
        pInternalAfter.style.color = 'purple';
        
        // C. 要素内の先頭に挿入（prepend/afterbegin の代わり）
        // insertAdjacentElement('afterbegin', 要素) を使用
        target.insertAdjacentElement('afterbegin', pInternalBefore);
        
        // D. 要素内の末尾に挿入（append/beforeend の代わり）
        // insertAdjacentElement('beforeend', 要素) を使用
        target.insertAdjacentElement('beforeend', pInternalAfter);

        // 必要に応じて、一度クリックしたらイベントリスナーを削除する
        // this.removeEventListener('click', arguments.callee);
    });
}

// ページ読み込み完了後に addP 関数を実行
//document.addEventListener('DOMContentLoaded', addP);

  // 第5問 Q5の要素をクリックしたらこの要素からis-bigというクラスを削除せよ。
  //classList
  function removeClass(){
  // idで取得する場合
  //たぶんq5ではなくてその上のクラス
  document.getElementById("q5").classList.remove("is-big");
}

  // 第6問 Q6の要素をクリックしたらこの要素を0.5秒かけてmargin-rightとmargin-bottomを150pxの位置に移動させよ。
 //function changeM(){
  //element.style.margin
  //JavaScriptで「0.5秒かけて要素を変更する」場合、
  //CSSのtransitionを使うのが最も簡単で滑らか。
  //JavaScriptだけでやる場合はsetIntervalやrequestAnimationFrameを使う。
  //requestAnimationFrame
  //秒数カウント0.5秒
  //marginの変更
  
  //setInterval


// 20251103 三宅さん、横方向にもずれるはず
//marginRightが効いてない？
// 検証ツールでみるとmaeginRightはついていたが見た目が変わらない
// marginRightがマイナス値になってしまう
/*

function animateMargin(element, start, end, duration) {
  const startTime = performance.now();

  function update(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1); // 0〜1
    const current = start + (end - start) * progress;
    // ここがおかしい　current2が取得できない
    const current2 = element.style.marginRight;
    //let style = window.getComputedStyle(element);

    console.log("current2："+current2);

    //ここでmarginRightの元の値にプラスしていきたい（currentがきいてない？）
    element.style.marginRight = current2 + current+ 'px';
    //element.style.marginRight = current + 'px';
    element.style.marginBottom = current + 'px';

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }

  requestAnimationFrame(update);
}

const box = document.getElementById('q6');

// 1秒後に 0px → 150px に 0.5秒かけて変更
//ここのsetTimeoutがq1にひっかかっている？
//1秒後、ではなくonClickにしたい
/*setTimeout(() => {
  animateMargin(box, 0, 150, 500);
}, 1000);
*/

//copilot改変
// クリック対象の要素を取得（例: id="myButton" のボタン）
//const button = document.getElementById("q6");

// アニメーション対象の要素
//const box = document.getElementById("q6");




//20251103ここのboxの指定がおかしいからmaeginRightが効いてない？
// クリック時にアニメーションを実行
//button.addEventListener("click", () => {
  //ここのstratに渡る値の0がおかしい？
  // 元のmarginの値を取得して渡したい
/*  const elm = document.querySelector('q6');
  const styles = window.getComputedStyle(elm);
  const {marginTop, marginRight, marginBottom, marginLeft} = styles;
  // => "4.8px", "3.2px", "4.8px", "3.2px" 

  // 単位を含む文字列で取得されるので parseFloat で数値に変換する
  Object.fromEntries(
    Object.entries({
      marginTop,
      marginRight,
      marginBottom,
      marginLeft,
    })
    .map(([key, value]) => [key, parseFloat(value) || 0])
  );
*/

//    animateMargin(box, 0, 150, 500);
//});
//*/



//wrapperでコンテナに入っているので見た目が変わらない
//20251210gemini
function animateMargin(element, start, end, duration) {
  const startTime = performance.now();

  function update(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1); // 0〜1
    
    // start (現在値) から end (目標値) までの値を計算
    const current = start + (end - start) * progress;
    
    // current は start〜end の絶対値なので、そのまま 'px' をつけて代入
    element.style.marginRight = current + 'px';
    element.style.marginBottom = current + 'px';

    if (progress < 1) {
      requestAnimationFrame(update);
    }
    
    // 確認用ログ (任意)
    // console.log(`Current Margin: ${current}px`); 
  }

  requestAnimationFrame(update);
}

// アニメーション対象の要素
const box = document.getElementById('q6');
// クリック対象の要素（今回は box そのものと想定）
const button = document.getElementById("q6"); 


// クリック時にアニメーションを実行
button.addEventListener("click", () => {
    // 1. 要素の計算済みスタイルを取得
    const style = window.getComputedStyle(box);
    
    // 2. 現在の marginRight の値 (単位 'px' を取り除き数値に変換) を取得
    //    parseFloatが失敗した場合(例: "auto")に備えて || 0 をつける
    const startMargin = parseFloat(style.marginRight) || 0;
    
    // 3. 現在の値から 150px へ 0.5秒 (500ms) かけてアニメーション
    //animateMargin(box, startMargin, 150, 500);
    // 相対的なアニメーションの場合
     animateMargin(box, startMargin, startMargin + 150, 500);
});






  // 第7問 Q7の要素をクリックしたら、その要素が「何番目のdlの子要素」かをconsole.log()とalert()を用いて表示させよ。（最初の要素は0ではなく1と表示されること）Hint：closest()メソッドを使う

  //Onclickで何番目のd1の子要素か取得
  //0からcount
  //console.log()で出力
  //alert()で出力

/*

 //20251103三宅さん、全体の中の何番目かでOK
 //dd dtの違いは考えない


  <dl id="myList">
  <dt>項目1</dt>
  <dd>説明1</dd>
  <dt>項目2</dt>
  <dd>説明2</dd>
</dl>

<script>
  // <dl> 要素を取得
  const dl = document.getElementById("myList");

  // <dt> の数
  const dtCount = dl.querySelectorAll("dt").length;

  // <dd> の数
  const ddCount = dl.querySelectorAll("dd").length;

  // <dt> と <dd> の合計
  const totalCount = dl.querySelectorAll("dt, dd").length;

  console.log("dt の数:", dtCount);
  console.log("dd の数:", ddCount);
  console.log("合計:", totalCount);
</script>


/*
2. 特定の要素が何番目か取得
<dl id="myList">
  <dt>HTML</dt>
  <dd>説明1</dd>
  <dt>CSS</dt>
  <dd>説明2</dd>
  <dt>JavaScript</dt>
  <dd>説明3</dd>
</dl>

<script>
  const dl = document.getElementById("myList");
  const dtList = Array.from(dl.querySelectorAll("dt"));

  // 例: 「CSS」が何番目の dt か調べる
  const target = dl.querySelector("dt:nth-of-type(2)");
  const index = dtList.indexOf(target); // 0始まり
  console.log("CSS は dt の中で", index + 1, "番目");
</script>
*/
//<script>
/*  const dl = document.getElementById("q7");
  const dtList = Array.from(dl.querySelectorAll("dt"));

  // 例: 「CSS」が何番目の dt か調べる
  const target = dl.querySelector("dt:nth-of-type(2)");
  const index = dtList.indexOf(target); // 0始まり
  console.log("CSS は dt の中で", index + 1, "番目");
  alert("CSS は dt の中で", index + 1, "番目");
*/
  //</script>

/*
3. クリックした要素が何番目か取得
<dl id="myList">
  <dt>HTML</dt>
  <dd>説明1</dd>
  <dt>CSS</dt>
  <dd>説明2</dd>
  <dt>JavaScript</dt>
  <dd>説明3</dd>
</dl>
*/
//<script>

//これだとdtしか取得できない
  const dtList2 = document.querySelectorAll("#q7 dt");
  //これだとだめ
  //const dtList2 = document.querySelectorAll("#q7 dt dd");
  //これだとだめ
  //const dtList2 = document.querySelectorAll("#q7");

  dtList2.forEach((dt, i) => {
    dt.addEventListener("click", () => {
      alert(`${dt.textContent} は ${i + 1} 番目の dt です`);
    });
  });

//</script>
/*
クリックした要素が <dl> 内で何番目か取得（dt と dd 混在版）
  <dl id="myList">
  <dt>HTML</dt>
  <dd>Webページの構造を記述する言語</dd>
  <dt>CSS</dt>
  <dd>Webページの見た目を装飾する言語</dd>
  <dt>JavaScript</dt>
  <dd>Webページに動きをつける言語</dd>
</dl>
*/
//<script>


  // <dl> 要素を取得
  const dl2 = document.getElementById("q7");

  // 子要素（dt, dd 両方）を配列化
  const allItems = Array.from(dl2.children);

  // 各要素にクリックイベントを設定
  allItems.forEach((el, index) => {
    el.addEventListener("click", () => {
     alert(`${el.tagName}「${el.textContent.trim()}」は ${index + 1} 番目の要素です`);
     //alert(`${el.tagName} ${index + 1} 番目の要素です`);
     // alert(`「${el.textContent.trim()}」は ${index + 1} 番目の要素です`);
    });
  });



/*
  //20251210gemini
  // クリックイベント内の処理を修正する場合
  dl2.addEventListener("click", () => {
    const type = dl2.tagName === "DT" ? "定義語" : "説明文";
    //alert(`これは${type}です。「${el.textContent.trim()}」は全体で ${index + 1} 番目の要素です`);
    alert(`「${dl2.textContent.trim()}」は ${index + 1} 番目の要素です`);
  });
*/


//</script>

//qiita</dl>
//ES2015で追加されたfindeIndex()メソッド


 // 第8問 Q8の要素をhoverしたらis-bigというクラスを付与し、hoverが外れたら、クラスを削除せよ。
 //マウスの判定にはaddEventListenerを使います
const elm = document.getElementById('q8');
// マウスで要素をhoverした時
  elm.addEventListener('mouseover', function() {
  //任意の処理
  //is-bigというクラスを付与
    elm.classList.add("is-big");
  });
// マウスが要素を離れた時
  elm.addEventListener('mouseleave', function() {
    //任意の処理
    //クラスの削除
    elm.classList.remove("is-big");
 });


  // 第9問 Q9の要素をクリックしたらこの要素にdata属性を設定し、その内容をconsoleに表示せよ。
  function addData(){
    //data属性を設定
    const element = document.getElementById('q9');
    element.dataset.name = 'data';
    //consoleに表示
    console.log("data属性："+ element.dataset.name);
  }

  // 第10問 Q10の子要素をクリックしたら、その要素のインデックスと等しいid="q11"の子要素にis-bigというクラスを追加し、それ以外のクラスからは削除せよ。（インデックスの一致する要素だけにis-bigがついている状態）
  //子要素のクリック判定
  //インデックス取得
  //id="q11"の子要素にis-bigというクラスを追加
  //それ以外のクラスからは削除
  //DOM操作、子要素の取得？
  //問7を参考に配列にいれて考える？
  // <dl> 要素を取得


/*
  const q10 = document.getElementById("q10");

  // 子要素（dt, dd 両方）を配列化
  const allItemq10 = Array.from(dl2.children);

  // 各要素にクリックイベントを設定
  allItemsq10.forEach((el, index) => {
    el.addEventListener("click", () => {
      //ここで判定?
      //フラグをつける？
      //クリックした要素にis-bigクラスの追加
      el.classList.add("is-big");
      //クリックした要素以外からクラスの削除
     alert(`${el.tagName}「${el.textContent.trim()}」は ${index + 1} 番目の要素です`);
     // alert(`「${el.textContent.trim()}」は ${index + 1} 番目の要素です`);
    });
  });
*/

//20251210三宅さん講義
//https://twotone.me/web/5803/
//要素を取得してinsertBeforeとAfter使う？

//20251217 Q10とQ11が対応したところを処理する



//20251217gemini
/*
const q10Items = document.querySelectorAll('#q10 > *');
const q11Items = document.querySelectorAll('#q11 > *');

q10Items.forEach((item, index) => {
  item.addEventListener('click', () => {
    // 1. 一旦すべてのq11の子要素から 'is-big' クラスを削除
    q11Items.forEach(el => {
      el.classList.remove('is-big');
    });

    // 2. クリックされた要素と同じインデックスの要素にだけ 'is-big' を追加
    q11Items[index].classList.add('is-big');
  });
});
*/


/**
 * q10の子要素をクリックした際、
 * 同じインデックスのq11の子要素にのみ'is-big'クラスを付与する関数
 */
/*
function setupSyncIsBigClass() {
  const q10Items = document.querySelectorAll('#q10 > *');
  const q11Items = document.querySelectorAll('#q11 > *');

  q10Items.forEach((item, index) => {
    item.addEventListener('click', () => {
      // q11のすべての子要素から'is-big'を削除
      q11Items.forEach(el => el.classList.remove('is-big'));

      // 対応するインデックスの要素が存在する場合のみクラスを追加
      if (q11Items[index]) {
        q11Items[index].classList.add('is-big');
      }
    });
  });
}
*/

// 関数の実行
//setupSyncIsBigClass();



/*
function setupSyncIsBigClass(event) {
  // 1. クリックされた要素（li）を取得
  const clickedItem = event.target;
  
  // 2. 親要素（#q10）から見て、クリックされた要素が何番目かを取得
  const parentQ10 = document.getElementById('q10');
  const q10Items = Array.from(parentQ10.children);
  const index = q10Items.indexOf(clickedItem);

  // li以外（隙間など）がクリックされた場合は何もしない
  if (index === -1) return;

  // 3. q11の子要素すべてから 'is-big' を削除
  const q11Items = document.querySelectorAll('#q11 > *');
  q11Items.forEach(el => el.classList.remove('is-big'));

  // 4. 同じインデックスの要素に 'is-big' を追加
  if (q11Items[index]) {
    q11Items[index].classList.add('is-big');
  }
}
*/

// HTMLの onclick は削除しておく
//onCllickだとeventを取得できないエラーが起きる
const q10 = document.getElementById('q10');

q10.addEventListener('click', (e) => {
  const items = Array.from(q10.children);
  const index = items.indexOf(e.target);

  if (index !== -1) {
    const q11Items = document.querySelectorAll('#q11 > *');
    q11Items.forEach(el => el.classList.remove('is-big'));
    if (q11Items[index]) {
      q11Items[index].classList.add('is-big');
    }
  }
});

 // 第11問 Q12をクリックしたら、Q13リストのli要素の順番と中身のテキストをconsoleに表示させよ。

 //idをつける必要があるq12とq13
//onClick
//q13要素の順番と中身の取得
//consoleに表示

// Q12の要素を取得
const q12Btn = document.getElementById('Q12');

// クリックイベントを設定
q12Btn.addEventListener('click', function() {
  // Q13のリスト内にある全ての li 要素を取得
  const q13Items = document.querySelectorAll('#q13 li');

  // 各要素に対してループ処理
  q13Items.forEach((li, index) => {
    // 順番（index）と中身（textContent）をコンソールに表示
    // ※indexは0から始まるので、1番目から表示したい場合は index + 1
    console.log(`順番: ${index+1}, 中身: ${li.textContent}`);
  });
});