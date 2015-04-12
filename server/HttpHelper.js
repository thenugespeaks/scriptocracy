//var cheerio = Meteor.npmRequire('cheerio');

Meteor.methods({

  'scrapeWebsite': function(url){

    return Meteor.http.call('GET', url);

  }

  /*,
  'getCheerio': function(content){

    var $ = cheerio.load(content);
    var resp = $('img');
    return resp;

  }
  */

});
