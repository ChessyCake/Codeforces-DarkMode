

const style = document.createElement("style");
style.textContent = `
  body {
    background: #000 !important;
    color: #eaeaea !important;
  }

   .datatable td.state {
  background-color: crimson !important;  
  color: #fff !important;
}


.datatable td.state:has(.notice.small) {
  background-color: crimson !important;
  color: white !important;
}


.datatable td.state:not(:has(.notice.small)) {
  background-color: #000 !important;
  color: #ccc !important;
}
   .user-admin {
    color: #eaeaea !important;
  }

  h1, h2, h3, h4, h5, h6 {
    color: #ffffff !important;
  }

  a {
    color: #6ab0ff !important;
  }

  .menu-list li a,
  .second-level-menu-list li a {
    color: #ffffff !important;
  }


  .borderBottomRound,
  .borderTopRound,
  .roundbox,
  .roundbox .dark,
  .roundbox .bottom-links {
    background: #000 !important;
  }

  div.ttypography .tt{
  background-color: black;
  }

  div.ttypography .bordertable thead th{
  background: black;
  }

  .SumoSelect>.CaptionCont{
  background: black;
  color: white;
  }

  div.setting-name{
  color: white;
  }

  div.ttypography thead th{
  color: white;
  }

  .notice {
    color: white !important;
}

  .datatable .dark {
    color: white;
    background-color: black;
   }

   body, dl, dt, dd, ul, ol, li, h1, h2, h3, h4, h5, h6, pre, form, fieldset, input, p, blockquote, th, td{
   background: black;
   color: #eaeaea;
   }

  input, textarea, select {
    background: #000 !important;
    color: #fff !important;
    border: 1px solid #555 !important;
  }

  .problems .accepted-problem td.act {
    background-color: green !important;
}

.problems .rejected-problem td.act {
    background-color: red!important;
}

#facebox .content{
background: black;
}

.test-for-popup pre{
background: black;
}

.problems .accepted-problem td.id {
    border-left: 6px solid green !important;
}

.problems .rejected-problem td.id {
    border-left: 6px solid red !important;
}

.problem-statement{
color: white;
}

.datatable .ilt{
background: black;
}

.datatable .irt{
background: black;
}

.notice {
    color: white;
}



div.datatable {
  background-color: #000 !important;
  padding-bottom: 3px;
  border: 1px solid white;
}

.pagination span.active {
    border: 1px solid white;
    background-color: crimson;
    font-weight: bold;
}

roundbox .caption {
    color: white !important;
    font-size: 1.5rem;
    font-weight: bold;
    margin: 0.2em 0;
    position: relative;
}

.datatable table {
    background: black;
}


.second-level-menu-list li.backLava .leftLava{
background: crimson !important;
}

.second-level-menu-list li.backLava{
background: crimson !important;
}


.problem-statement .header .title{
  color: white;
}
   
.problem-statement .time-limit, .problem-statement .memory-limit, .problem-statement .input-file, .problem-statement .output-file{
color: white;
}

.problem-statement .section-title {
color: white;
}

.problem-statement .sample-tests .title{
color: white;
}

.ace_content{
background: black !important;
color: white !important;
}

.ace_editor {
  background: #000 !important;
  color: #fff !important;
}

.ace_editor .ace_content {
  background: #000 !important;
}

.ace_editor .ace_active-line {
  background: #111 !important;
}

.ace_editor .ace_selection {
  background: rgba(220, 20, 60, 0.25) !important;
}

.ace_editor .ace_cursor {
  border-left: 2px solid #fff !important;
}

.user-black{
color: gray !important;
}

.ace_gutter-layer{
 background: black !important;
 color: white !important;
}

.second-level-menu-list li.backLava .leftLava {
  background: crimson !important;
}

.MathJax span{
color: white;
}

.highlighted-row td, .highlighted-row th{
background: crimson !important;
}

.problem-statement .sample-tests pre{
background: black !important;
}


.problem-statement .test-example-line-even {
    background-color: black !important;
}

.roundbox .caption{
color: white !important;
}

.problem-statement .test-example-line-even:hover{
background: crimson !important;
color: white !important;
}

.problem-statement .test-example-line-odd:hover{
background: crimson !important;
color: white !important;
}


div.ttypography pre, div.ttypography code {
    color: white;
}


}
`;
document.head.appendChild(style);
