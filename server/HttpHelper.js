//var cheerio = Meteor.npmRequire('cheerio');

Meteor.methods({

  'scrapeWebsite': function(url){

    console.log('inside scrapeWebsite');
    console.log('getting url: ' + url);
    return Meteor.http.call('GET', url);

    // HTTP.call( 'GET', url, {}, function( error, response ) {
    //   if ( error ) {
    //     console.log( error );
    //   } else {
    //     console.log( response );
    //     return response;
    //   }
    // });

  }

  /*,
  'getCheerio': function(content){

    var $ = cheerio.load(content);
    var resp = $('img');
    return resp;

  }
  */

});
