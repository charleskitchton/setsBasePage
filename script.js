
  window.MathJax = {
        options: {
          enableMenu: true            // right-click context menu
        },
        chtml: {
          displayOverflow: 'linebreak', // display equations wrap instead of overflowing
          linebreaks: {
            inline: true,             // allow breaking
            width: '100%',            // break to fit the container width
            lineleading: 0.2
          }
        }
      };

         (function () {
        var t, lastW = window.innerWidth;
        window.addEventListener('resize', function () {
          clearTimeout(t);
          t = setTimeout(function () {
            if (window.innerWidth === lastW || !window.MathJax || !MathJax.startup) return;
            lastW = window.innerWidth;
            MathJax.startup.promise = MathJax.startup.promise.then(function () {
              MathJax.startup.document.state(0);
              return MathJax.typesetPromise();
            });
          }, 150);
        });
      })();

    function toggleAnswer(id){
    let answer = document.getElementById(id);

    if(answer.style.display === "block"){
        answer.style.display = "none";
    } else {
        answer.style.display = "block";
    }
}