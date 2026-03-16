
const express=require("express");
const ejs=require("ejs");
const _ = require("lodash");
const { result, compact }= require("lodash");
const mysql = require('mysql');

const app=express();
app.use(express.static("public"));
app.set('view engine','ejs');


//database connection

var connection1 =mysql.createConnection({
    host:DBHOST,
    user:DBUSER,
    database:DBNAME,
    password:DBPASSWORD,
    port:DBPORT,
 charset: "utf8mb4_unicode_ci"

 });
connection1.connect();

// routes using database


app.get("/programming/python/",function(req,res){
connection.query(" select * from chatgpt where id > 28200 limit 50",function(err,results){
  if(err)
  {
    console.log(err);
  }
  res.render("python/proghome.ejs",{
    
    fire:results
  });
});
});



//Python home page
app.get("/programming/python/page/:number",function(req,res){
  const pageNumber = parseInt(req.params.number);
  const pageSize = 200; // Number of rows to fetch per page
  const offset = (pageNumber - 1) * pageSize;
  const query = 'SELECT * from grepper LIMIT ? OFFSET ?';

connection1.query(query, [pageSize, offset],function(err,results){
  if(err)
  {
    console.log(err);
  }
  res.render("python/proghome.ejs",{
    
    fire:results,
    pageNumber:pageNumber
  });
});
});

//JavaScript home page
app.get("/programming/javascript/page/:number",function(req,res){
  const pageNumber = parseInt(req.params.number);
//  const javascriptpage=pageNumber+39368;
  const pageSize = 200; // Number of rows to fetch per page
  const offset = ((pageNumber - 1) * pageSize)+39637;
  const query = 'SELECT * from grepper LIMIT ? OFFSET ?';

connection1.query(query, [pageSize, offset],function(err,results){
  if(err)
  {
    console.log(err);
  }
  res.render("python/javascriptsnippethome.ejs",{

    fire:results,
    pageNumber:pageNumber
  });
});
});


//Java Home page
app.get("/programming/java/page/:number",function(req,res){
  const pageNumber = parseInt(req.params.number);
//  const javascriptpage=pageNumber+39368;
  const pageSize = 200; // Number of rows to fetch per page
  const offset = ((pageNumber - 1) * pageSize)+91259;
  const query = 'SELECT * from grepper LIMIT ? OFFSET ?';

connection1.query(query, [pageSize, offset],function(err,results){
  if(err)
  {
    console.log(err);
  }
  res.render("python/javahome.ejs",{

    fire:results,
    pageNumber:pageNumber
  });
});
});


//C++ home page
app.get("/programming/c\\+\\+/page/:number",function(req,res){
  const pageNumber = parseInt(req.params.number);
//  const javascriptpage=pageNumber+39368;
  const pageSize = 200; // Number of rows to fetch per page
  const offset = ((pageNumber - 1) * pageSize)+106300;
  const query = 'SELECT * from grepper LIMIT ? OFFSET ?';

connection1.query(query, [pageSize, offset],function(err,results){
  if(err)
  {
    console.log(err);
  }
  res.render("python/cplusplushome.ejs",{

    fire:results,
    pageNumber:pageNumber
  });
});
});


//C home page
app.get("/programming/c/page/:number",function(req,res){
  const pageNumber = parseInt(req.params.number);
//  const javascriptpage=pageNumber+39368;
  const pageSize = 200; // Number of rows to fetch per page
  const offset = ((pageNumber - 1) * pageSize)+112312;
  const query = 'SELECT * from grepper LIMIT ? OFFSET ?';

connection1.query(query, [pageSize, offset],function(err,results){
  if(err)
  {
    console.log(err);
  }
  res.render("python/chome.ejs",{

    fire:results,
    pageNumber:pageNumber
  });
});
});


//ruby home page
app.get("/programming/ruby/page/:number",function(req,res){
  const pageNumber = parseInt(req.params.number);
//  const javascriptpage=pageNumber+39368;
  const pageSize = 200; // Number of rows to fetch per page
  const offset = ((pageNumber - 1) * pageSize)+116184;
  const query = 'SELECT * from grepper LIMIT ? OFFSET ?';

connection1.query(query, [pageSize, offset],function(err,results){
  if(err)
  {
    console.log(err);
  }
  res.render("python/rubyhome.ejs",{

    fire:results,
    pageNumber:pageNumber
  });
});
});


//SQL home page
app.get("/programming/sql/page/:number",function(req,res){
  const pageNumber = parseInt(req.params.number);
//  const javascriptpage=pageNumber+39368;
  const pageSize = 200; // Number of rows to fetch per page
  const offset = ((pageNumber - 1) * pageSize)+118030;
  const query = 'SELECT * from grepper LIMIT ? OFFSET ?';

connection1.query(query, [pageSize, offset],function(err,results){
  if(err)
  {
    console.log(err);
  }
  res.render("python/sqlhome.ejs",{

    fire:results,
    pageNumber:pageNumber
  });
});
});

//TypeScript home page
app.get("/programming/typescript/page/:number",function(req,res){
  const pageNumber = parseInt(req.params.number);
//  const javascriptpage=pageNumber+39368;
  const pageSize = 200; // Number of rows to fetch per page
  const offset = ((pageNumber - 1) * pageSize)+128318;
  const query = 'SELECT * from grepper LIMIT ? OFFSET ?';

connection1.query(query, [pageSize, offset],function(err,results){
  if(err)
  {
    console.log(err);
  }
  res.render("python/typescripthome.ejs",{

    fire:results,
    pageNumber:pageNumber
  });
});
});

// R home page
app.get("/programming/r/page/:number",function(req,res){
  const pageNumber = parseInt(req.params.number);
//  const javascriptpage=pageNumber+39368;
  const pageSize = 200; // Number of rows to fetch per page
  const offset = ((pageNumber - 1) * pageSize)+135223;
  const query = 'SELECT * from grepper LIMIT ? OFFSET ?';

connection1.query(query, [pageSize, offset],function(err,results){
  if(err)
  {
    console.log(err);
  }
  res.render("python/rhome.ejs",{

    fire:results,
    pageNumber:pageNumber
  });
});
});

//Dart home page
app.get("/programming/dart/page/:number",function(req,res){
  const pageNumber = parseInt(req.params.number);
//  const javascriptpage=pageNumber+39368;
  const pageSize = 200; // Number of rows to fetch per page
  const offset = ((pageNumber - 1) * pageSize)+136703;
  const query = 'SELECT * from grepper LIMIT ? OFFSET ?';

connection1.query(query, [pageSize, offset],function(err,results){
  if(err)
  {
    console.log(err);
  }
  res.render("python/darthome.ejs",{

    fire:results,
    pageNumber:pageNumber
  });
});
});

//C# home page
app.get("/programming/c%23/page/:number",function(req,res){
  const pageNumber = parseInt(req.params.number);
//  const javascriptpage=pageNumber+39368;
  const pageSize = 200; // Number of rows to fetch per page
  const offset = ((pageNumber - 1) * pageSize)+138861;
  const query = 'SELECT * from grepper LIMIT ? OFFSET ?';

connection1.query(query, [pageSize, offset],function(err,results){
  if(err)
  {
    console.log(err);
  }
  res.render("python/c#home.ejs",{

    fire:results,
    pageNumber:pageNumber
  });
});
});

//HTML home page
app.get("/programming/html/page/:number",function(req,res){
  const pageNumber = parseInt(req.params.number);
//  const javascriptpage=pageNumber+39368;
  const pageSize = 200; // Number of rows to fetch per page
  const offset = ((pageNumber - 1) * pageSize)+149951;
  const query = 'SELECT * from grepper LIMIT ? OFFSET ?';

connection1.query(query, [pageSize, offset],function(err,results){
  if(err)
  {
    console.log(err);
  }
  res.render("python/htmlhome.ejs",{

    fire:results,
    pageNumber:pageNumber
  });
});
});

//CSS home page
app.get("/programming/css/page/:number",function(req,res){
  const pageNumber = parseInt(req.params.number);
//  const javascriptpage=pageNumber+39368;
  const pageSize = 200; // Number of rows to fetch per page
  const offset = ((pageNumber - 1) * pageSize)+160893;
  const query = 'SELECT * from grepper LIMIT ? OFFSET ?';

connection1.query(query, [pageSize, offset],function(err,results){
  if(err)
  {
    console.log(err);
  }
  res.render("python/csshome.ejs",{

    fire:results,
    pageNumber:pageNumber
  });
});
});

//PHP home page
app.get("/programming/php/page/:number",function(req,res){
  const pageNumber = parseInt(req.params.number);
//  const javascriptpage=pageNumber+39368;
  const pageSize = 200; // Number of rows to fetch per page
  const offset = ((pageNumber - 1) * pageSize)+169992;
  const query = 'SELECT * from grepper LIMIT ? OFFSET ?';

connection1.query(query, [pageSize, offset],function(err,results){
  if(err)
  {
    console.log(err);
  }
  res.render("python/phphome.ejs",{

    fire:results,
    pageNumber:pageNumber
  });
});
});

//Shell home page
app.get("/programming/shell/page/:number",function(req,res){
  const pageNumber = parseInt(req.params.number);
//  const javascriptpage=pageNumber+39368;
  const pageSize = 200; // Number of rows to fetch per page
  const offset = ((pageNumber - 1) * pageSize)+188743;
  const query = 'SELECT * from grepper LIMIT ? OFFSET ?';

connection1.query(query, [pageSize, offset],function(err,results){
  if(err)
  {
    console.log(err);
  }
  res.render("python/shellhome.ejs",{

    fire:results,
    pageNumber:pageNumber
  });
});
});

//Swift home page
app.get("/programming/swift/page/:number",function(req,res){
  const pageNumber = parseInt(req.params.number);
//  const javascriptpage=pageNumber+39368;
  const pageSize = 200; // Number of rows to fetch per page
  const offset = ((pageNumber - 1) * pageSize)+224533;
  const query = 'SELECT * from grepper LIMIT ? OFFSET ?';

connection1.query(query, [pageSize, offset],function(err,results){
  if(err)
  {
    console.log(err);
  }
  res.render("python/swifthome.ejs",{

    fire:results,
    pageNumber:pageNumber
  });
});
});

//GO home page
app.get("/programming/go/page/:number",function(req,res){
  const pageNumber = parseInt(req.params.number);
//  const javascriptpage=pageNumber+39368;
  const pageSize = 200; // Number of rows to fetch per page
  const offset = ((pageNumber - 1) * pageSize)+226418;
  const query = 'SELECT * from grepper LIMIT ? OFFSET ?';

connection1.query(query, [pageSize, offset],function(err,results){
  if(err)
  {
    console.log(err);
  }
  res.render("python/gohome.ejs",{

    fire:results,
    pageNumber:pageNumber
  });
});
});

//kotlin home page
app.get("/programming/kotlin/page/:number",function(req,res){
  const pageNumber = parseInt(req.params.number);
//  const javascriptpage=pageNumber+39368;
  const pageSize = 200; // Number of rows to fetch per page
  const offset = ((pageNumber - 1) * pageSize)+228728;
  const query = 'SELECT * from grepper LIMIT ? OFFSET ?';

connection1.query(query, [pageSize, offset],function(err,results){
  if(err)
  {
    console.log(err);
  }
  res.render("python/kotlinhome.ejs",{

    fire:results,
    pageNumber:pageNumber
  });
});
});

//powershell home page
app.get("/programming/powershell/page/:number",function(req,res){
  const pageNumber = parseInt(req.params.number);
//  const javascriptpage=pageNumber+39368;
  const pageSize = 200; // Number of rows to fetch per page
  const offset = ((pageNumber - 1) * pageSize)+229650;
  const query = 'SELECT * from grepper LIMIT ? OFFSET ?';

connection1.query(query, [pageSize, offset],function(err,results){
  if(err)
  {
    console.log(err);
  }
  res.render("python/powershellhome.ejs",{

    fire:results,
    pageNumber:pageNumber
  });
});
});

// scala home page
app.get("/programming/scala/page/:number",function(req,res){
  const pageNumber = parseInt(req.params.number);
//  const javascriptpage=pageNumber+39368;
  const pageSize = 200; // Number of rows to fetch per page
  const offset = ((pageNumber - 1) * pageSize)+230745;
  const query = 'SELECT * from grepper LIMIT ? OFFSET ?';

connection1.query(query, [pageSize, offset],function(err,results){
  if(err)
  {
    console.log(err);
  }
  res.render("python/scalahome.ejs",{

    fire:results,
    pageNumber:pageNumber
  });
});
});

//VBA home page

app.get("/programming/vba/page/:number",function(req,res){
  const pageNumber = parseInt(req.params.number);
//  const javascriptpage=pageNumber+39368;
  const pageSize = 200; // Number of rows to fetch per page
  const offset = ((pageNumber - 1) * pageSize)+231445;
  const query = 'SELECT * from grepper LIMIT ? OFFSET ?';

connection1.query(query, [pageSize, offset],function(err,results){
  if(err)
  {
    console.log(err);
  }
  res.render("python/vbahome.ejs",{

    fire:results,
    pageNumber:pageNumber
  });
});
});

// remaining home page

app.get("/programming/archive/page/:number",function(req,res){
  const pageNumber = parseInt(req.params.number);
//  const javascriptpage=pageNumber+39368;
  const pageSize = 200; // Number of rows to fetch per page
  const offset = ((pageNumber - 1) * pageSize)+232184;
  const query = 'SELECT * from grepper LIMIT ? OFFSET ?';

connection1.query(query, [pageSize, offset],function(err,results){
  if(err)
  {
    console.log(err);
  }
  res.render("python/otherhome.ejs",{

    fire:results,
    pageNumber:pageNumber
  });
});
});

//Stackoverflow question
 
app.get("/programming/questions/page/:number",function(req,res){
  const pageNumber = parseInt(req.params.number);
//  const javascriptpage=pageNumber+39368;
  const pageSize = 200; // Number of rows to fetch per page
  const offset = ((pageNumber - 1) * pageSize);
  const query = 'SELECT * from stackoverflow LIMIT ? OFFSET ?';

connection1.query(query, [pageSize, offset],function(err,results){
  if(err)
  {
    console.log(err);
  }
  res.render("python/stackoverflowhome.ejs",{

    fire:results,
    pageNumber:pageNumber
  });
});
});


app.get("/programming/python/:rls",function(req,res){
var urls=_.toLower(req.params.urls);
var dodo=String(urls);
  connection1.query("select id,title,today,content,popularity,programlang,url,descriptions,idescriptions from chatgpt where url ='"+urls+"'" ,function(err,results,fields){
    if(err)
    {
      console.log(err);
    }
    connection1.query("select * from chatgpt  where id between 0 and 50",function(error,member,field){
      if(error)
     {
       console.log(error);
     }
    res.render("python/pythoncode.ejs",{
      id:results[0].id,
      title:results[0].title,
      today:results[0].today,
      content:results[0].content,
      popularity:results[0].popularity,
      programlang:results[0].programlang,
      url:results[0].url,
      descriptions:results[0].descriptions,
      idescriptions:results[0].idescriptions,
      fire:member
    });
  });
  });
});



//Python code fetch
app.get("/programming/python/:urls",function(req,res){
var urls=_.toLower(req.params.urls);
var dodo=String(urls);
  connection1.query("select id,title,today,answer1,answer2,answer3,popularity,programlang,url,readtime from grepper where url ='"+urls+"'" ,function(err,results,fields){
    if(err)
    {
      console.log(err);
    }
    connection1.query("select * from grepper  where id between 150 and 170",function(error,member,field){
      if(error)
     {
       console.log(error);
     }
    res.render("python/pythoncode.ejs",{
      id:results[0].id,
      title:results[0].title,
      today:results[0].today,
      answer1:results[0].answer1,
      answer2:results[0].answer2,
      answer3:results[0].answer3,
      popularity:results[0].popularity,
      programlang:results[0].programlang,
      url:results[0].url,
      readtime:results[0].readtime,
      fire:member
    });
  });
  });
});

//JavaScript code fetch
app.get("/programming/javascript/:urls",function(req,res){
var urls=_.toLower(req.params.urls);
var dodo=String(urls);
  connection1.query("select id,title,today,answer1,answer2,answer3,popularity,programlang,url,readtime from grepper where url ='"+urls+"'" ,function(err
,results,fields){
    if(err)
    {
      console.log(err);
    }
    connection1.query("select * from grepper  where id between 40000 and 40030",function(error,member,field){
      if(error)
     {
       console.log(error);
     }
    res.render("python/javascriptsnippet.ejs",{
      id:results[0].id,
      title:results[0].title,
      today:results[0].today,
      answer1:results[0].answer1,
      answer2:results[0].answer2,
      answer3:results[0].answer3,
      popularity:results[0].popularity,
      programlang:results[0].programlang,
      url:results[0].url,
      readtime:results[0].readtime,
      fire:member
    });
  });
  });
});


//Java code fetch
app.get("/programming/java/:urls",function(req,res){
var urls=_.toLower(req.params.urls);
var dodo=String(urls);
  connection1.query("select id,title,today,answer1,answer2,answer3,popularity,programlang,url,readtime from grepper where url ='"+urls+"'" ,function(err
,results,fields){    
if(err){
      console.log(err);
    }
    connection1.query("select * from grepper  where id between 95260 and 95290",function(error,member,field){
      if(error)
     {
       console.log(error);
     }
    res.render("python/javacode.ejs",{
      id:results[0].id,
      title:results[0].title,
      today:results[0].today,
      answer1:results[0].answer1,
      answer2:results[0].answer2,
      answer3:results[0].answer3,
      popularity:results[0].popularity,
      programlang:results[0].programlang,
      url:results[0].url,
      readtime:results[0].readtime,
      fire:member
    });
  });
  });
});



//C++ code fetch
app.get("/programming/c\\+\\+/:urls",function(req,res){
var urls=_.toLower(req.params.urls);
var dodo=String(urls);
  connection1.query("select id,title,today,answer1,answer2,answer3,popularity,programlang,url,readtime from grepper where url ='"+urls+"'" ,function(err
,results,fields){
if(err){
      console.log(err);
    }
    connection1.query("select * from grepper  where id between 106900 and 106930",function(error,member,field){
      if(error)
     {
       console.log(error);
     }
    res.render("python/cpluspluscode.ejs",{
      id:results[0].id,
      title:results[0].title,
      today:results[0].today,
      answer1:results[0].answer1,
      answer2:results[0].answer2,
      answer3:results[0].answer3,
      popularity:results[0].popularity,
      programlang:results[0].programlang,
      url:results[0].url,
      readtime:results[0].readtime,
      fire:member
    });
  });
  });
});


// C code fetch
app.get("/programming/c/:urls",function(req,res){
var urls=_.toLower(req.params.urls);
var dodo=String(urls);
  connection1.query("select id,title,today,answer1,answer2,answer3,popularity,programlang,url,readtime from grepper where url ='"+urls+"'" ,function(err
,results,fields){
if(err){
      console.log(err);
    }
    connection1.query("select * from grepper  where id between 114000 and 114030",function(error,member,field){
      if(error)
     {
       console.log(error);
     }
    res.render("python/ccode.ejs",{
      id:results[0].id,
      title:results[0].title,
      today:results[0].today,
      answer1:results[0].answer1,
      answer2:results[0].answer2,
      answer3:results[0].answer3,
      popularity:results[0].popularity,
      programlang:results[0].programlang,
      url:results[0].url,
      readtime:results[0].readtime,
      fire:member
    });
  });
  });
});

//Ruby code fetch
app.get("/programming/ruby/:urls",function(req,res){
var urls=_.toLower(req.params.urls);
var dodo=String(urls);
  connection1.query("select id,title,today,answer1,answer2,answer3,popularity,programlang,url,readtime from grepper where url ='"+urls+"'" ,function(err
,results,fields){
if(err){
      console.log(err);
    }
    connection1.query("select * from grepper  where id between 117000 and 117030",function(error,member,field){
      if(error)
     {
       console.log(error);
     }
    res.render("python/rubycode.ejs",{
      id:results[0].id,
      title:results[0].title,
      today:results[0].today,
      answer1:results[0].answer1,
      answer2:results[0].answer2,
      answer3:results[0].answer3,
      popularity:results[0].popularity,
      programlang:results[0].programlang,
      url:results[0].url,
      readtime:results[0].readtime,
      fire:member
    });
  });
  });
});

//SQL code fetch
app.get("/programming/sql/:urls",function(req,res){
  var urls=_.toLower(req.params.urls);
  var dodo=String(urls);
    connection1.query("select id,title,today,answer1,answer2,answer3,popularity,programlang,url,readtime from grepper where url ='"+urls+"'" ,function(err
  ,results,fields){
  if(err){
        console.log(err);
      }
      connection1.query("select * from grepper  where id between 119000 and 119030",function(error,member,field){
        if(error)
       {
         console.log(error);
       }
      res.render("python/sqlcode.ejs",{
        id:results[0].id,
        title:results[0].title,
        today:results[0].today,
        answer1:results[0].answer1,
        answer2:results[0].answer2,
        answer3:results[0].answer3,
        popularity:results[0].popularity,
        programlang:results[0].programlang,
        url:results[0].url,
        readtime:results[0].readtime,
        fire:member
      });
    });
    });
  });

  //TypeScript code fetch
  app.get("/programming/typescript/:urls",function(req,res){
    var urls=_.toLower(req.params.urls);
    var dodo=String(urls);
      connection1.query("select id,title,today,answer1,answer2,answer3,popularity,programlang,url,readtime from grepper where url ='"+urls+"'" ,function(err
    ,results,fields){
    if(err){
          console.log(err);
        }
        connection1.query("select * from grepper  where id between 130000 and 130030",function(error,member,field){
          if(error)
         {
           console.log(error);
         }
        res.render("python/typescriptcode.ejs",{
          id:results[0].id,
          title:results[0].title,
          today:results[0].today,
          answer1:results[0].answer1,
          answer2:results[0].answer2,
          answer3:results[0].answer3,
          popularity:results[0].popularity,
          programlang:results[0].programlang,
          url:results[0].url,
          readtime:results[0].readtime,
          fire:member
        });
      });
      });
    });

    //R code fetch 
    app.get("/programming/r/:urls",function(req,res){
      var urls=_.toLower(req.params.urls);
      var dodo=String(urls);
        connection1.query("select id,title,today,answer1,answer2,answer3,popularity,programlang,url,readtime from grepper where url ='"+urls+"'" ,function(err
      ,results,fields){
      if(err){
            console.log(err);
          }
          connection1.query("select * from grepper  where id between 136000 and 136030",function(error,member,field){
            if(error)
           {
             console.log(error);
           }
          res.render("python/rcode.ejs",{
            id:results[0].id,
            title:results[0].title,
            today:results[0].today,
            answer1:results[0].answer1,
            answer2:results[0].answer2,
            answer3:results[0].answer3,
            popularity:results[0].popularity,
            programlang:results[0].programlang,
            url:results[0].url,
            readtime:results[0].readtime,
            fire:member
          });
        });
        });
      });

    //Dart code fech
    app.get("/programming/dart/:urls",function(req,res){
      var urls=_.toLower(req.params.urls);
      var dodo=String(urls);
        connection1.query("select id,title,today,answer1,answer2,answer3,popularity,programlang,url,readtime from grepper where url ='"+urls+"'" ,function(err
      ,results,fields){
      if(err){
            console.log(err);
          }
          connection1.query("select * from grepper  where id between 137000 and 137030",function(error,member,field){
            if(error)
           {
             console.log(error);
           }
          res.render("python/dartcode.ejs",{
            id:results[0].id,
            title:results[0].title,
            today:results[0].today,
            answer1:results[0].answer1,
            answer2:results[0].answer2,
            answer3:results[0].answer3,
            popularity:results[0].popularity,
            programlang:results[0].programlang,
            url:results[0].url,
            readtime:results[0].readtime,
            fire:member
          });
        });
        });
      });

      //C# code fetch
      app.get("/programming/c%23/:urls",function(req,res){
        var urls=_.toLower(req.params.urls);
        var dodo=String(urls);
          connection1.query("select id,title,today,answer1,answer2,answer3,popularity,programlang,url,readtime from grepper where url ='"+urls+"'" ,function(err
        ,results,fields){
        if(err){
              console.log(err);
            }
            connection1.query("select * from grepper  where id between 145000 and 145030",function(error,member,field){
              if(error)
             {
               console.log(error);
             }
            res.render("python/c#code.ejs",{
              id:results[0].id,
              title:results[0].title,
              today:results[0].today,
              answer1:results[0].answer1,
              answer2:results[0].answer2,
              answer3:results[0].answer3,
              popularity:results[0].popularity,
              programlang:results[0].programlang,
              url:results[0].url,
              readtime:results[0].readtime,
              fire:member
            });
          });
          });
        });

        //HTML code fetch
        app.get("/programming/html/:urls",function(req,res){
          var urls=_.toLower(req.params.urls);
          var dodo=String(urls);
            connection1.query("select id,title,today,answer1,answer2,answer3,popularity,programlang,url,readtime from grepper where url ='"+urls+"'" ,function(err
          ,results,fields){
          if(err){
                console.log(err);
              }
              connection1.query("select * from grepper  where id between 150000 and 150030",function(error,member,field){
                if(error)
               {
                 console.log(error);
               }
              res.render("python/htmlcode.ejs",{
                id:results[0].id,
                title:results[0].title,
                today:results[0].today,
                answer1:results[0].answer1,
                answer2:results[0].answer2,
                answer3:results[0].answer3,
                popularity:results[0].popularity,
                programlang:results[0].programlang,
                url:results[0].url,
                readtime:results[0].readtime,
                fire:member
              });
            });
            });
          });

          //CSS code fetch
          app.get("/programming/css/:urls",function(req,res){
            var urls=_.toLower(req.params.urls);
            var dodo=String(urls);
              connection1.query("select id,title,today,answer1,answer2,answer3,popularity,programlang,url,readtime from grepper where url ='"+urls+"'" ,function(err
            ,results,fields){
            if(err){
                  console.log(err);
                }
                connection1.query("select * from grepper  where id between 164000 and 164030",function(error,member,field){
                  if(error)
                 {
                   console.log(error);
                 }
                res.render("python/csscode.ejs",{
                  id:results[0].id,
                  title:results[0].title,
                  today:results[0].today,
                  answer1:results[0].answer1,
                  answer2:results[0].answer2,
                  answer3:results[0].answer3,
                  popularity:results[0].popularity,
                  programlang:results[0].programlang,
                  url:results[0].url,
                  readtime:results[0].readtime,
                  fire:member
                });
              });
              });
            });

            //php code fetch
            app.get("/programming/php/:urls",function(req,res){
              var urls=_.toLower(req.params.urls);
              var dodo=String(urls);
                connection1.query("select id,title,today,answer1,answer2,answer3,popularity,programlang,url,readtime from grepper where url ='"+urls+"'" ,function(err
              ,results,fields){
              if(err){
                    console.log(err);
                  }
                  connection1.query("select * from grepper  where id between 184000 and 184030",function(error,member,field){
                    if(error)
                   {
                     console.log(error);
                   }
                  res.render("python/phpcode.ejs",{
                    id:results[0].id,
                    title:results[0].title,
                    today:results[0].today,
                    answer1:results[0].answer1,
                    answer2:results[0].answer2,
                    answer3:results[0].answer3,
                    popularity:results[0].popularity,
                    programlang:results[0].programlang,
                    url:results[0].url,
                    readtime:results[0].readtime,
                    fire:member
                  });
                });
                });
              });

            //Shell code fetch
            app.get("/programming/shell/:urls",function(req,res){
              var urls=_.toLower(req.params.urls);
              var dodo=String(urls);
                connection1.query("select id,title,today,answer1,answer2,answer3,popularity,programlang,url,readtime from grepper where url ='"+urls+"'" ,function(err
              ,results,fields){
              if(err){
                    console.log(err);
                  }
                  connection1.query("select * from grepper  where id between 200000 and 200030",function(error,member,field){
                    if(error)
                   {
                     console.log(error);
                   }
                  res.render("python/shellcode.ejs",{
                    id:results[0].id,
                    title:results[0].title,
                    today:results[0].today,
                    answer1:results[0].answer1,
                    answer2:results[0].answer2,
                    answer3:results[0].answer3,
                    popularity:results[0].popularity,
                    programlang:results[0].programlang,
                    url:results[0].url,
                    readtime:results[0].readtime,
                    fire:member
                  });
                });
                });
              });
              
            //swift code fetch
            app.get("/programming/swift/:urls",function(req,res){
              var urls=_.toLower(req.params.urls);
              var dodo=String(urls);
                connection1.query("select id,title,today,answer1,answer2,answer3,popularity,programlang,url,readtime from grepper where url ='"+urls+"'" ,function(err
              ,results,fields){
              if(err){
                    console.log(err);
                  }
                  connection1.query("select * from grepper  where id between 225000 and 225030",function(error,member,field){
                    if(error)
                   {
                     console.log(error);
                   }
                  res.render("python/swiftcode.ejs",{
                    id:results[0].id,
                    title:results[0].title,
                    today:results[0].today,
                    answer1:results[0].answer1,
                    answer2:results[0].answer2,
                    answer3:results[0].answer3,
                    popularity:results[0].popularity,
                    programlang:results[0].programlang,
                    url:results[0].url,
                    readtime:results[0].readtime,
                    fire:member
                  });
                });
                });
              });

            //Go code fetch
            app.get("/programming/go/:urls",function(req,res){
              var urls=_.toLower(req.params.urls);
              var dodo=String(urls);
                connection1.query("select id,title,today,answer1,answer2,answer3,popularity,programlang,url,readtime from grepper where url ='"+urls+"'" ,function(err
              ,results,fields){
              if(err){
                    console.log(err);
                  }
                  connection1.query("select * from grepper  where id between 227000 and 227030",function(error,member,field){
                    if(error)
                   {
                     console.log(error);
                   }
                  res.render("python/gocode.ejs",{
                    id:results[0].id,
                    title:results[0].title,
                    today:results[0].today,
                    answer1:results[0].answer1,
                    answer2:results[0].answer2,
                    answer3:results[0].answer3,
                    popularity:results[0].popularity,
                    programlang:results[0].programlang,
                    url:results[0].url,
                    readtime:results[0].readtime,
                    fire:member
                  });
                });
                });
              });
            //Kotlin code fetch
            app.get("/programming/kotlin/:urls",function(req,res){
              var urls=_.toLower(req.params.urls);
              var dodo=String(urls);
                connection1.query("select id,title,today,answer1,answer2,answer3,popularity,programlang,url,readtime from grepper where url ='"+urls+"'" ,function(err
              ,results,fields){
              if(err){
                    console.log(err);
                  }
                  connection1.query("select * from grepper  where id between 229300 and 229330",function(error,member,field){
                    if(error)
                   {
                     console.log(error);
                   }
                  res.render("python/kotlincode.ejs",{
                    id:results[0].id,
                    title:results[0].title,
                    today:results[0].today,
                    answer1:results[0].answer1,
                    answer2:results[0].answer2,
                    answer3:results[0].answer3,
                    popularity:results[0].popularity,
                    programlang:results[0].programlang,
                    url:results[0].url,
                    readtime:results[0].readtime,
                    fire:member
                  });
                });
                });
              });
            //powershell code fetch
            app.get("/programming/powershell/:urls",function(req,res){
              var urls=_.toLower(req.params.urls);
              var dodo=String(urls);
                connection1.query("select id,title,today,answer1,answer2,answer3,popularity,programlang,url,readtime from grepper where url ='"+urls+"'" ,function(err
              ,results,fields){
              if(err){
                    console.log(err);
                  }
                  connection1.query("select * from grepper  where id between 230600 and 230630",function(error,member,field){
                    if(error)
                   {
                     console.log(error);
                   }
                  res.render("python/powershellcode.ejs",{
                    id:results[0].id,
                    title:results[0].title,
                    today:results[0].today,
                    answer1:results[0].answer1,
                    answer2:results[0].answer2,
                    answer3:results[0].answer3,
                    popularity:results[0].popularity,
                    programlang:results[0].programlang,
                    url:results[0].url,
                    readtime:results[0].readtime,
                    fire:member
                  });
                });
                });
              });
             
              //Scala code fetch
              app.get("/programming/scala/:urls",function(req,res){
                var urls=_.toLower(req.params.urls);
                var dodo=String(urls);
                  connection1.query("select id,title,today,answer1,answer2,answer3,popularity,programlang,url,readtime from grepper where url ='"+urls+"'" ,function(err
                ,results,fields){
                if(err){
                      console.log(err);
                    }
                    connection1.query("select * from grepper  where id between 231400 and 231430",function(error,member,field){
                      if(error)
                     {
                       console.log(error);
                     }
                    res.render("python/scalacode.ejs",{
                      id:results[0].id,
                      title:results[0].title,
                      today:results[0].today,
                      answer1:results[0].answer1,
                      answer2:results[0].answer2,
                      answer3:results[0].answer3,
                      popularity:results[0].popularity,
                      programlang:results[0].programlang,
                      url:results[0].url,
                      readtime:results[0].readtime,
                      fire:member
                    });
                  });
                  });
                });

              //VBA code fetch
              app.get("/programming/vba/:urls",function(req,res){
                var urls=_.toLower(req.params.urls);
                var dodo=String(urls);
                  connection1.query("select id,title,today,answer1,answer2,answer3,popularity,programlang,url,readtime from grepper where url ='"+urls+"'" ,function(err
                ,results,fields){
                if(err){
                      console.log(err);
                    }
                    connection1.query("select * from grepper  where id between 232150 and 232180",function(error,member,field){
                      if(error)
                     {
                       console.log(error);
                     }
                    res.render("python/vbacode.ejs",{
                      id:results[0].id,
                      title:results[0].title,
                      today:results[0].today,
                      answer1:results[0].answer1,
                      answer2:results[0].answer2,
                      answer3:results[0].answer3,
                      popularity:results[0].popularity,
                      programlang:results[0].programlang,
                      url:results[0].url,
                      readtime:results[0].readtime,
                      fire:member
                    });
                  });
                  });
                });

  //Rust code fetch
              app.get("/programming/rust/:urls",function(req,res){
                var urls=_.toLower(req.params.urls);
                var dodo=String(urls);
                  connection1.query("select id,title,today,answer1,answer2,answer3,popularity,programlang,url,readtime from grepper where url ='"+urls+"'" ,function(err
                ,results,fields){
                if(err){
                      console.log(err);
                    }
                    connection1.query("select * from grepper  where id between 233220 and 233250",function(error,member,field){
                      if(error)
                     {
                       console.log(error);
                     }
                    res.render("python/rustcode.ejs",{
                      id:results[0].id,
                      title:results[0].title,
                      today:results[0].today,
                      answer1:results[0].answer1,
                      answer2:results[0].answer2,
                      answer3:results[0].answer3,
                      popularity:results[0].popularity,
                      programlang:results[0].programlang,
                      url:results[0].url,
                      readtime:results[0].readtime,
                      fire:member
                    });
                  });
                  });
                });


  //elixir code fetch
              app.get("/programming/elixir/:urls",function(req,res){
                var urls=_.toLower(req.params.urls);
                var dodo=String(urls);
                  connection1.query("select id,title,today,answer1,answer2,answer3,popularity,programlang,url,readtime from grepper where url ='"+urls+"'" ,function(err
                ,results,fields){
                if(err){
                      console.log(err);
                    }
                    connection1.query("select * from grepper  where id between 233360 and 233390",function(error,member,field){
                      if(error)
                     {
                       console.log(error);
                     }
                    res.render("python/elixircode.ejs",{
                      id:results[0].id,
                      title:results[0].title,
                      today:results[0].today,
                      answer1:results[0].answer1,
                      answer2:results[0].answer2,
                      answer3:results[0].answer3,
                      popularity:results[0].popularity,
                      programlang:results[0].programlang,
                      url:results[0].url,
                      readtime:results[0].readtime,
                      fire:member
                    });
                  });
                  });
                });


  //F# code fetch
              app.get("/programming/f#/:urls",function(req,res){
                var urls=_.toLower(req.params.urls);
                var dodo=String(urls);
                  connection1.query("select id,title,today,answer1,answer2,answer3,popularity,programlang,url,readtime from grepper where url ='"+urls+"'" ,function(err
                ,results,fields){
                if(err){
                      console.log(err);
                    }
                    connection1.query("select * from grepper  where id between 233400 and 233430",function(error,member,field){
                      if(error)
                     {
                       console.log(error);
                     }
                    res.render("python/F#code.ejs",{
                      id:results[0].id,
                      title:results[0].title,
                      today:results[0].today,
                      answer1:results[0].answer1,
                      answer2:results[0].answer2,
                      answer3:results[0].answer3,
                      popularity:results[0].popularity,
                      programlang:results[0].programlang,
                      url:results[0].url,
                      readtime:results[0].readtime,
                      fire:member
                    });
                  });
                  });
                });

  //webassemply code fetch
              app.get("/programming/webassembly/:urls",function(req,res){
                var urls=_.toLower(req.params.urls);
                var dodo=String(urls);
                  connection1.query("select id,title,today,answer1,answer2,answer3,popularity,programlang,url,readtime from grepper where url ='"+urls+"'" ,function(err
                ,results,fields){
                if(err){
                      console.log(err);
                    }
                    connection1.query("select * from grepper  where id between 233460 and 233490",function(error,member,field){
                      if(error)
                     {
                       console.log(error);
                     }
                    res.render("python/webassemblycode.ejs",{
                      id:results[0].id,
                      title:results[0].title,
                      today:results[0].today,
                      answer1:results[0].answer1,
                      answer2:results[0].answer2,
                      answer3:results[0].answer3,
                      popularity:results[0].popularity,
                      programlang:results[0].programlang,
                      url:results[0].url,
                      readtime:results[0].readtime,
                      fire:member
                    });
                  });
                  });
                });


  //matlab code fetch
              app.get("/programming/matlab/:urls",function(req,res){
                var urls=_.toLower(req.params.urls);
                var dodo=String(urls);
                  connection1.query("select id,title,today,answer1,answer2,answer3,popularity,programlang,url,readtime from grepper where url ='"+urls+"'" ,function(err
                ,results,fields){
                if(err){
                      console.log(err);
                    }
                    connection1.query("select * from grepper  where id between 234130 and 234160",function(error,member,field){
                      if(error)
                     {
                       console.log(error);
                     }
                    res.render("python/matlab.ejs",{
                      id:results[0].id,
                      title:results[0].title,
                      today:results[0].today,
                      answer1:results[0].answer1,
                      answer2:results[0].answer2,
                      answer3:results[0].answer3,
                      popularity:results[0].popularity,
                      programlang:results[0].programlang,
                      url:results[0].url,
                      readtime:results[0].readtime,
                      fire:member
                    });
                  });
                  });
                });

 
 //Haskell code fetch
              app.get("/programming/haskell/:urls",function(req,res){
                var urls=_.toLower(req.params.urls);
                var dodo=String(urls);
                  connection1.query("select id,title,today,answer1,answer2,answer3,popularity,programlang,url,readtime from grepper where url ='"+urls+"'" ,function(err
                ,results,fields){
                if(err){
                      console.log(err);
                    }
                    connection1.query("select * from grepper  where id between 234270 and 234300",function(error,member,field){
                      if(error)
                     {
                       console.log(error);
                     }
                    res.render("python/haskell.ejs",{
                      id:results[0].id,
                      title:results[0].title,
                      today:results[0].today,
                      answer1:results[0].answer1,
                      answer2:results[0].answer2,
                      answer3:results[0].answer3,
                      popularity:results[0].popularity,
                      programlang:results[0].programlang,
                      url:results[0].url,
                      readtime:results[0].readtime,
                      fire:member
                    });
                  });
                  });
                });

 //perl code fetch
              app.get("/programming/perl/:urls",function(req,res){
                var urls=_.toLower(req.params.urls);
                var dodo=String(urls);
                  connection1.query("select id,title,today,answer1,answer2,answer3,popularity,programlang,url,readtime from grepper where url ='"+urls+"'" ,function(err
                ,results,fields){
                if(err){
                      console.log(err);
                    }
                    connection1.query("select * from grepper  where id between 235110 and 235140",function(error,member,field){
                      if(error)
                     {
                       console.log(error);
                     }
                    res.render("python/perl.ejs",{
                      id:results[0].id,
                      title:results[0].title,
                      today:results[0].today,
                      answer1:results[0].answer1,
                      answer2:results[0].answer2,
                      answer3:results[0].answer3,
                      popularity:results[0].popularity,
                      programlang:results[0].programlang,
                      url:results[0].url,
                      readtime:results[0].readtime,
                      fire:member
                    });
                  });
                  });
                });

 //groovy code fetch
              app.get("/programming/groovy/:urls",function(req,res){
                var urls=_.toLower(req.params.urls);
                var dodo=String(urls);
                  connection1.query("select id,title,today,answer1,answer2,answer3,popularity,programlang,url,readtime from grepper where url ='"+urls+"'" ,function(err
                ,results,fields){
                if(err){
                      console.log(err);
                    }
                    connection1.query("select * from grepper  where id between 2352190 and 235220",function(error,member,field){
                      if(error)
                     {
                       console.log(error);
                     }
                    res.render("python/groovy.ejs",{
                      id:results[0].id,
                      title:results[0].title,
                      today:results[0].today,
                      answer1:results[0].answer1,
                      answer2:results[0].answer2,
                      answer3:results[0].answer3,
                      popularity:results[0].popularity,
                      programlang:results[0].programlang,
                      url:results[0].url,
                      readtime:results[0].readtime,
                      fire:member
                    });
                  });
                  });
                });

 //Delphi code fetch
              app.get("/programming/delphi/:urls",function(req,res){
                var urls=_.toLower(req.params.urls);
                var dodo=String(urls);
                  connection1.query("select id,title,today,answer1,answer2,answer3,popularity,programlang,url,readtime from grepper where url ='"+urls+"'" ,function(err
                ,results,fields){
                if(err){
                      console.log(err);
                    }
                    connection1.query("select * from grepper  where id between 235330 and 235360",function(error,member,field){
                      if(error)
                     {
                       console.log(error);
                     }
                    res.render("python/delphi.ejs",{
                      id:results[0].id,
                      title:results[0].title,
                      today:results[0].today,
                      answer1:results[0].answer1,
                      answer2:results[0].answer2,
                      answer3:results[0].answer3,
                      popularity:results[0].popularity,
                      programlang:results[0].programlang,
                      url:results[0].url,
                      readtime:results[0].readtime,
                      fire:member
                    });
                  });
                  });
                });


 //Excel code fetch
              app.get("/programming/excel/:urls",function(req,res){
                var urls=_.toLower(req.params.urls);
                var dodo=String(urls);
                  connection1.query("select id,title,today,answer1,answer2,answer3,popularity,programlang,url,readtime from grepper where url ='"+urls+"'" ,function(err
                ,results,fields){
                if(err){
                      console.log(err);
                    }
                    connection1.query("select * from grepper  where id between 236510 and 236540",function(error,member,field){
                      if(error)
                     {
                       console.log(error);
                     }
                    res.render("python/excel.ejs",{
                      id:results[0].id,
                      title:results[0].title,
                      today:results[0].today,
                      answer1:results[0].answer1,
                      answer2:results[0].answer2,
                      answer3:results[0].answer3,
                      popularity:results[0].popularity,
                      programlang:results[0].programlang,
                      url:results[0].url,
                      readtime:results[0].readtime,
                      fire:member
                    });
                  });
                  });
                });



 //basic code fetch
              app.get("/programming/basic/:urls",function(req,res){
                var urls=_.toLower(req.params.urls);
                var dodo=String(urls);
                  connection1.query("select id,title,today,answer1,answer2,answer3,popularity,programlang,url,readtime from grepper where url ='"+urls+"'" ,function(err
                ,results,fields){
                if(err){
                      console.log(err);
                    }
                    connection1.query("select * from grepper  where id between 237030 and 237060",function(error,member,field){
                      if(error)
                     {
                       console.log(error);
                     }
                    res.render("python/basic.ejs",{
                      id:results[0].id,
                      title:results[0].title,
                      today:results[0].today,
                      answer1:results[0].answer1,
                      answer2:results[0].answer2,
                      answer3:results[0].answer3,
                      popularity:results[0].popularity,
                      programlang:results[0].programlang,
                      url:results[0].url,
                      readtime:results[0].readtime,
                      fire:member
                    });
                  });
                  });
                });

 //solidity code fetch
              app.get("/programming/solidity/:urls",function(req,res){
                var urls=_.toLower(req.params.urls);
                var dodo=String(urls);
                  connection1.query("select id,title,today,answer1,answer2,answer3,popularity,programlang,url,readtime from grepper where url ='"+urls+"'" ,function(err
                ,results,fields){
                if(err){
                      console.log(err);
                    }
                    connection1.query("select * from grepper  where id between 237270 and 237300",function(error,member,field){
                      if(error)
                     {
                       console.log(error);
                     }
                    res.render("python/solidity.ejs",{
                      id:results[0].id,
                      title:results[0].title,
                      today:results[0].today,
                      answer1:results[0].answer1,
                      answer2:results[0].answer2,
                      answer3:results[0].answer3,
                      popularity:results[0].popularity,
                      programlang:results[0].programlang,
                      url:results[0].url,
                      readtime:results[0].readtime,
                      fire:member
                    });
                  });
                  });
                });



 //Abap code fetch
              app.get("/programming/abap/:urls",function(req,res){
                var urls=_.toLower(req.params.urls);
                var dodo=String(urls);
                  connection1.query("select id,title,today,answer1,answer2,answer3,popularity,programlang,url,readtime from grepper where url ='"+urls+"'" ,function(err
                ,results,fields){
                if(err){
                      console.log(err);
                    }
                    connection1.query("select * from grepper  where id between 237320 and 237350",function(error,member,field){
                      if(error)
                     {
                       console.log(error);
                     }
                    res.render("python/abap.ejs",{
                      id:results[0].id,
                      title:results[0].title,
                      today:results[0].today,
                      answer1:results[0].answer1,
                      answer2:results[0].answer2,
                      answer3:results[0].answer3,
                      popularity:results[0].popularity,
                      programlang:results[0].programlang,
                      url:results[0].url,
                      readtime:results[0].readtime,
                      fire:member
                    });
                  });
                  });
                });


 //juila code fetch
              app.get("/programming/julia/:urls",function(req,res){
                var urls=_.toLower(req.params.urls);
                var dodo=String(urls);
                  connection1.query("select id,title,today,answer1,answer2,answer3,popularity,programlang,url,readtime from grepper where url ='"+urls+"'" ,function(err
                ,results,fields){
                if(err){
                      console.log(err);
                    }
                    connection1.query("select * from grepper  where id between 237410 and 237440",function(error,member,field){
                      if(error)
                     {
                       console.log(error);
                     }
                    res.render("python/julia.ejs",{
                      id:results[0].id,
                      title:results[0].title,
                      today:results[0].today,
                      answer1:results[0].answer1,
                      answer2:results[0].answer2,
                      answer3:results[0].answer3,
                      popularity:results[0].popularity,
                      programlang:results[0].programlang,
                      url:results[0].url,
                      readtime:results[0].readtime,
                      fire:member
                    });
                  });
                  });
                });





 //Stackoverflow code fetch
              app.get("/programming/questions/:urls",function(req,res){
                var urls=_.toLower(req.params.urls);
                var dodo=String(urls);
                  connection1.query("select id,header,today,finaltag,question,stackanswer1,stackanswer2,stackanswer3,aianswer1,aianswer2,aianswer3,popularity,url,readtime from stackoverflow where url ='"+urls+"'" ,function(err
                ,results,fields){
                if(err){
                      console.log(err);
                    }
                    connection1.query("select * from stackoverflow  where id between 5000 and 5040",function(error,member,field){
                      if(error)
                     {
                       console.log(error);
                     }
                    res.render("python/stackoverflowcode.ejs",{
                      id:results[0].id,
                      header:results[0].header,
                      today:results[0].today,
   finaltag:results[0].finaltag,

                      question:results[0].question,
                     stackanswer1:results[0].stackanswer1,
                     stackanswer2:results[0].stackanswer2,
                     stackanswer3:results[0].stackanswer3,
                      aianswer1:results[0].aianswer1,
                      aianswer2:results[0].aianswer2,
                      aianswer3:results[0].aianswer3,
                      popularity:results[0].popularity,
                      url:results[0].url,
                      readtime:results[0].readtime,
                      fire:member
                    });
                  });
                  });
                });


              //other langugage code fetch 
              app.get("/programming/archive/:urls",function(req,res){
                var urls=_.toLower(req.params.urls);
                var dodo=String(urls);
                  connection1.query("select id,title,today,answer1,answer2,answer3,popularity,programlang,url,readtime from grepper where url ='"+urls+"'" ,function(err
                ,results,fields){
                if(err){
                      console.log(err);
                    }
                    connection1.query("select * from grepper  where id between 235366 and 235396",function(error,member,field){
                      if(error)
                     {
                       console.log(error);
                     }
                    res.render("python/othercode.ejs",{
                      id:results[0].id,
                      title:results[0].title,
                      today:results[0].today,
                      answer1:results[0].answer1,
                      answer2:results[0].answer2,
                      answer3:results[0].answer3,
                      popularity:results[0].popularity,
                      programlang:results[0].programlang,
                      url:results[0].url,
                      readtime:results[0].readtime,
                      fire:member
                    });
                  });
                  });
                });
              

app.get("/programming/javascript/:urls",function(req,res){
var urls=_.toLower(req.params.urls);
var dodo=String(urls);
  connection.query("select id,title,today,content,popularity,programlang,url,descriptions,idescriptions from chatgpt where url ='"+urls+"' and id>29392" ,function(err,results,fields){
    if(err)
    {
      console.log(err);
    }
    connection.query("select * from chatgpt  where id between 41000 and 41020",function(error,member,field){
      if(error)
     {
       console.log(error);
     }
    res.render("python/javascriptcode.ejs",{
      id:results[0].id,
      title:results[0].title,
      today:results[0].today,
      content:results[0].content,
      popularity:results[0].popularity,
      programlang:results[0].programlang,
      url:results[0].url,
      descriptions:results[0].descriptions,
      idescriptions:results[0].idescriptions,
      fire:member
    });
  });
  });
});



// sitemap routes
app.get("/ads.txt",function(req,res){
  res.contentType('text');
  res.render("ads.txt");
});

app.get("/robots.txt",function(req,res){
  res.contentType('text');
  res.render("robots.txt");
});


app.get("/loaderio-f92b49700be7aaec3f6cddaf13f120a5.txt",function(req,res){
  res.contentType('text');
  res.render("loaderio-f92b49700be7aaec3f6cddaf13f120a5.txt");
});


app.get("/stacksitemap1.xml",function(req,res){
res.contentType('application/xml');
res.render("/stacksitemap1.xml");
});


app.get("/stacksitemap2.xml",function(req,res){
res.contentType('application/xml');
res.render("/stacksitemap2.xml");
});


app.get("/stacksitemap3.xml",function(req,res){
res.contentType('application/xml');
res.render("/stacksitemap3.xml");
});


app.get("/stacksitemap4.xml",function(req,res){
res.contentType('application/xml');
res.render("/stacksitemap4.xml");
});


app.get("/stacksitemap5.xml",function(req,res){
res.contentType('application/xml');
res.render("/stacksitemap5.xml");
});


app.get("/stacksitemap6.xml",function(req,res){
res.contentType('application/xml');
res.render("/stacksitemap6.xml");
});


app.get("/stacksitemap7.xml",function(req,res){
res.contentType('application/xml');
res.render("/stacksitemap7.xml");
});


app.get("/stacksitemap8.xml",function(req,res){
res.contentType('application/xml');
res.render("/stacksitemap8.xml");
});


app.get("/stacksitemap9.xml",function(req,res){
res.contentType('application/xml');
res.render("/stacksitemap9.xml");
});app.get("/stacksitemap1.xml",function(req,res){
res.contentType('application/xml');
res.render("/stacksitemap1.xml");
});


app.get("/stacksitemap2.xml",function(req,res){
res.contentType('application/xml');
res.render("/stacksitemap2.xml");
});


app.get("/stacksitemap3.xml",function(req,res){
res.contentType('application/xml');
res.render("/stacksitemap3.xml");
});


app.get("/stacksitemap4.xml",function(req,res){
res.contentType('application/xml');
res.render("/stacksitemap4.xml");
});


app.get("/stacksitemap5.xml",function(req,res){
res.contentType('application/xml');
res.render("/stacksitemap5.xml");
});


app.get("/stacksitemap6.xml",function(req,res){
res.contentType('application/xml');
res.render("/stacksitemap6.xml");
});


app.get("/stacksitemap7.xml",function(req,res){
res.contentType('application/xml');
res.render("/stacksitemap7.xml");
});


app.get("/stacksitemap8.xml",function(req,res){
res.contentType('application/xml');
res.render("/stacksitemap8.xml");
});


app.get("/stacksitemap9.xml",function(req,res){
res.contentType('application/xml');
res.render("/stacksitemap9.xml");
});


app.get("/sitemaporiginal1.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemaporiginal1.xml");
});


app.get("/sitemaporiginal2.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemaporiginal2.xml");
});


app.get("/sitemaporiginal3.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemaporiginal3.xml");
});


app.get("/sitemaporiginal4.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemaporiginal4.xml");
});


app.get("/sitemaporiginal5.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemaporiginal5.xml");
});


app.get("/sitemaporiginal6.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemaporiginal6.xml");
});


app.get("/sitemaporiginal7.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemaporiginal7.xml");
});


app.get("/sitemaporiginal8.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemaporiginal8.xml");
});


app.get("/sitemaporiginal9.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemaporiginal9.xml");
});


app.get("/sitemaporiginal10.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemaporiginal10.xml");
});


app.get("/sitemaporiginal11.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemaporiginal11.xml");
});


app.get("/sitemaporiginal12.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemaporiginal12.xml");
});


app.get("/sitemaporiginal13.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemaporiginal13.xml");
});


app.get("/sitemaporiginal14.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemaporiginal14.xml");
});


app.get("/sitemaporiginal15.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemaporiginal15.xml");
});


app.get("/sitemaporiginal16.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemaporiginal16.xml");
});


app.get("/sitemaporiginal17.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemaporiginal17.xml");
});


app.get("/sitemaporiginal18.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemaporiginal18.xml");
});


app.get("/sitemaporiginal19.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemaporiginal19.xml");
});


app.get("/sitemaporiginal20.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemaporiginal20.xml");
});


app.get("/sitemaporiginal21.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemaporiginal21.xml");
});


app.get("/sitemaporiginal22.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemaporiginal22.xml");
});


app.get("/sitemaporiginal23.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemaporiginal23.xml");
});


app.get("/sitemaporiginal24.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemaporiginal24.xml");
});


app.get("/sitemaporiginal25.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemaporiginal25.xml");
});


app.get("/sitemaporiginal26.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemaporiginal26.xml");
});


app.get("/sitemaporiginal27.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemaporiginal27.xml");
});


app.get("/sitemaporiginal28.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemaporiginal28.xml");
});


app.get("/sitemaporiginal29.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemaporiginal29.xml");
});


app.get("/sitemaporiginal30.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemaporiginal30.xml");
});



app.get("/sitemap.xml",function(req,res){
  res.contentType('application/xml');
  res.render("sitemap.xml");
});

app.get("/sitemap2.xml",function(req,res){
  res.contentType('application/xml');
  res.render("sitemap2.xml");
});

app.get("/sitemap3.xml",function(req,res){
  res.contentType('application/xml');
  res.render("sitemap3.xml");
});

app.get("/python.xml",function(req,res){
  res.contentType('application/xml');
  res.render("python.xml");
});
app.get("/finalpy.xml",function(req,res){
  res.contentType('application/xml');
  res.render("finalpy.xml");
});
app.get("/pythonpage.xml",function(req,res){
  res.contentType('application/xml');
  res.render("pythonpage.xml");
});



app.get("/dell.xml",function(req,res){
  res.contentType('application/xml');
  res.render("dell.xml");
});

app.get("/casio.xml",function(req,res){
  res.contentType('application/xml');
  res.render("casio.xml");
});

app.get("/sitemap4.xml",function(req,res){
  res.contentType('application/xml');
  res.render("sitemap4.xml");
});

app.get("/sitemap5.xml",function(req,res){
  res.contentType('application/xml');
  res.render("sitemap5.xml");
});

app.get("/jssitemap.xml",function(req,res){
  res.contentType('application/xml');
  res.render("jssitemap.xml");
});

app.get("/jssitemap2.xml",function(req,res){
  res.contentType('application/xml');
  res.render("jssitemap2.xml");
});

app.get("/boat.xml",function(req,res){
  res.contentType('application/xml');
  res.render("boat.xml");
});

app.get("/jssitemap3.xml",function(req,res){
  res.contentType('application/xml');
  res.render("jssitemap3.xml");
});


app.get("/sitemap6.xml",function(req,res){
  res.contentType('application/xml');
  res.render("sitemap6.xml");
});

app.get("/google.xml",function(req,res){
  res.contentType('application/xml');
  res.render("google.xml");

});


app.get("/googlesearch.xml",function(req,res){
  res.contentType('application/xml');
  res.render("googlesearch.xml");

});
app.get("/searchconsole.xml",function(req,res){
  res.contentType('application/xml');
  res.render("searchconsole.xml");
});

app.get("/sitemapmain1.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemapmain1.xml");
});


app.get("/sitemapmain2.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemapmain2.xml");
});


app.get("/sitemapmain3.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemapmain3.xml");
});


app.get("/sitemapmain4.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemapmain4.xml");
});


app.get("/sitemapmain5.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemapmain5.xml");
});


app.get("/sitemapmain6.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemapmain6.xml");
});


app.get("/sitemapmain7.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemapmain7.xml");
});


app.get("/sitemapmain8.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemapmain8.xml");
});


app.get("/sitemapmain9.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemapmain9.xml");
});


app.get("/sitemapmain10.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemapmain10.xml");
});


app.get("/sitemapmain11.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemapmain11.xml");
});


app.get("/sitemapmain12.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemapmain12.xml");
});


app.get("/sitemapmain13.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemapmain13.xml");
});


app.get("/sitemapmain14.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemapmain14.xml");
});


app.get("/sitemapmain15.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemapmain15.xml");
});


app.get("/sitemapmain16.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemapmain16.xml");
});


app.get("/sitemapmain17.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemapmain17.xml");
});


app.get("/sitemapmain18.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemapmain18.xml");
});


app.get("/sitemapmain19.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemapmain19.xml");
});


app.get("/sitemapmain20.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemapmain20.xml");
});


app.get("/sitemapmain21.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemapmain21.xml");
});


app.get("/sitemapmain22.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemapmain22.xml");
});


app.get("/sitemapmain23.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemapmain23.xml");
});


app.get("/sitemapmain24.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemapmain24.xml");
});


app.get("/sitemapmain25.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemapmain25.xml");
});


app.get("/sitemapmain26.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemapmain26.xml");
});


app.get("/sitemapmain27.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemapmain27.xml");
});


app.get("/sitemapmain28.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemapmain28.xml");
});


app.get("/sitemapmain29.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemapmain29.xml");
});


app.get("/sitemapmain30.xml",function(req,res){
res.contentType('application/xml');
res.render("/sitemapmain30.xml");
});


//routes of webpages
app.get("/",function(req,res){
    res.render("home.ejs");
});
app.get("/about-us/",function(req,res){
  res.render("aboutus.ejs");
});
app.get("/privacy-policy/",function(req,res){
  res.render("privacy.ejs");
});
app.get("/terms-and-conditions/",function(req,res){
  res.render("terms.ejs");
});  

//Deep Learning routes
app.get("/deep-learning/quick-introduction-to-artificial-neural-networks/",function(req,res){
  res.render("deeplearning/ann.ejs");
});
app.get("/deep-learning/quick-introduction-to-boltzmann-machine/",function(req,res){
  res.render("deeplearning/boltz.ejs");
});  
app.get("/deep-learning/quick-introduction-to-convolutional-neural-networks/",function(req,res){
  res.render("deeplearning/cnn.ejs");
});
app.get("/deep-learning/",function(req,res){
  res.render("deeplearning/deep.ejs");
});
app.get("/deep-learning/quick-introduction-to-deep-learning/",function(req,res){
  res.render("deeplearning/deeplearning.ejs");
});
app.get("/deep-learning/quick-introduction-to-auto-encoders/",function(req,res){
  res.render("deeplearning/encoder.ejs");
});
app.get("/deep-learning/quick-introduction-to-recurrent-neural-networks/",function(req,res){
  res.render("deeplearning/rnn.ejs");
});
app.get("/deep-learning/quick-introduction-to-self-organizing-maps/",function(req,res){
  res.render("deeplearning/som.ejs");
});

//Machine learning routes
app.get("/machine-learning/quick-explanation-of-apriori-algorithm/",function(req,res){
  res.render("machinelearning/apriori.ejs");
});
app.get("/machine-learning/quick-explanation-of-decision-tree-classifier/",function(req,res){
  res.render("machinelearning/dtc.ejs");
});
app.get("/machine-learning/quick-explanation-of-decision-tree-regression/",function(req,res){
  res.render("machinelearning/dtr.ejs");
});
app.get("/machine-learning/quick-explanation-of-eclat-algorithm/",function(req,res){
  res.render("machinelearning/eclat.ejs");
});
app.get("/machine-learning/quick-explanation-of-hierarchical-clustering/",function(req,res){
  res.render("machinelearning/hier.ejs");
});
app.get("/machine-learning/quick-explanation-of-k-means-clustering/",function(req,res){
  res.render("machinelearning/k-mean.ejs");
});
app.get("/machine-learning/quick-explanation-of-k-nearest-neighbors/",function(req,res){
  res.render("machinelearning/knn.ejs");
});
app.get("/machine-learning/quick-explanation-of-kernel-support-vector-machine/",function(req,res){
  res.render("machinelearning/ksvm.ejs");
});
app.get("/machine-learning/quick-explanation-of-linear-discriminant-analysis/",function(req,res){
  res.render("machinelearning/lda.ejs");
});
app.get("/machine-learning/quick-explanation-of-logistic-regression/",function(req,res){
  res.render("machinelearning/logistic.ejs");
});
app.get("/machine-learning/",function(req,res){
  res.render("machinelearning/machine.ejs");
});
app.get("/machine-learning/quick-explanation-of-multiple-linear-regression/",function(req,res){
  res.render("machinelearning/multiplereg.ejs");
});
app.get("/machine-learning/quick-explanation-of-naive-bayes-classifier/",function(req,res){
  res.render("machinelearning/naive.ejs");
});
app.get("/machine-learning/quick-explanation-of-principal-component-analysis/",function(req,res){
  res.render("machinelearning/pca.ejs");
});
app.get("/machine-learning/quick-explanation-of-polynomial-regression/",function(req,res){
  res.render("machinelearning/polyreg.ejs");
});
app.get("/machine-learning/quick-explanation-of-random-forest-classifier/",function(req,res){
  res.render("machinelearning/rfc.ejs");
});
app.get("/machine-learning/quick-explanation-of-random-forest-regression/",function(req,res){
  res.render("machinelearning/rfr.ejs");
});
app.get("/machine-learning/quick-explanation-of-simple-linear-regression/",function(req,res){
  res.render("machinelearning/simplereg.ejs");
});
app.get("/machine-learning/quick-explanation-of-support-vector-machine/",function(req,res){
  res.render("machinelearning/svm.ejs");
});
app.get("/machine-learning/quick-explanation-of-support-vector-regression/",function(req,res){
  res.render("machinelearning/svr.ejs");
});
app.get("/machine-learning/quick-explanation-of-thompson-sampling-algorithm/",function(req,res){
  res.render("machinelearning/thompson.ejs");
});
app.get("/machine-learning/quick-explanation-of-upper-confidence-bound-algorithm/",function(req,res){
  res.render("machinelearning/ucb.ejs");
});  
app.get("/machine-learning/quick-explanation-of-xgboost-algorithm/",function(req,res){
  res.render("machinelearning/xgboost.ejs");
});

//ML Projects
app.get("/ai-projects/transform-your-photos-into-cartoons-with-machine-learning/",function(req,res){
  res.render("projects/cartoon.ejs");
});
app.get("/ai-projects/emojify-create-your-own-emoji-with-machine-learning/",function(req,res){
  res.render("projects/emojify.ejs");
});
app.get("/ai-projects/handwritten-character-recognition-with-machine-learning/",function(req,res){
  res.render("projects/handwriting.ejs");
});
app.get("/ai-projects/housing-prices-prediction-with-machine-learning/",function(req,res){
  res.render("projects/house.ejs");
});
app.get("/ai-projects/advance-image-segmentation-with-machine-learning/",function(req,res){
  res.render("projects/imagerec.ejs");
});
app.get("/ai-projects/iris-flowers-classification-with-machine-learning/",function(req,res){
  res.render("projects/iris.ejs");
});
app.get("/ai-projects/loan-prediction-with-machine-learning/",function(req,res){
  res.render("projects/loan.ejs");
});
app.get("/ai-projects/automatic-license-number-plate-recognition-system-with-deep-learning/",function(req,res){
  res.render("projects/plate.ejs");
});
app.get("/ai-projects/",function(req,res){
  res.render("projects/project.ejs");
});
app.get("/ai-projects/advance-sentiment-analysis-with-machine-learning/",function(req,res){
  res.render("projects/sentiment.ejs");
});
app.get("/ai-projects/sign-language-recognition-with-deep-learning/",function(req,res){
  res.render("projects/sign.ejs");
});
app.get("/ai-projects/stock-prices-prediction-with-machine-learning/",function(req,res){
  res.render("projects/stock.ejs");
});
app.get("/ai-projects/titanic-survival-project-with-machine-learning/",function(req,res){
  res.render("projects/titanic.ejs");
});
app.get("/ai-projects/uber-data-analysis-project-with-machine-learning/",function(req,res){
  res.render("projects/uber.ejs");
});
app.get("/ai-projects/wine-quality-test-with-machine-learning/",function(req,res){
  res.render("projects/wine.ejs");
});
app.get("/ai-projects/xbox-game-prediction-with-machine-learning/",function(req,res){
  res.render("projects/xbox.ejs");
});

app.use(function(req,res){
  res.status(404).render("status.ejs");
});

app.listen(process.env.PORT || 3000,function(){
  console.log("running");
});  
