
Meteor.methods({
    shortenUrl: function(url){
        var bitlyToken = 'c2de806153752ed95d062f3567f5b95d11f06f43';

        var apiUrl = 'https://api-ssl.bitly.com/v3/shorten?access_token=' + bitlyToken;
        apiUrl = apiUrl + '&longUrl=' + url;

        console.log('shorten this url: ' + apiUrl);

        return JSON.parse(Meteor.http.call('GET', apiUrl));

    },
    newTweet: function(status){

        //var twit = Meteor.npmRequire('twit');
        //import twit from 'twit';
        console.log('calling require twit');
        import twit from 'twit';

        //var twit = require('twit');

        twitter = new twit({
            consumer_key: 'v3h7ptVlRLLeJBKLvQRqT2iYm',
            consumer_secret: 'ZZdCW54Sx955OdPo6RKRIgsueahce2ea8jal2mmB1tYs0014z7',
            access_token: '2505613153-RD55v5dlB8txtPdTzsFzmdRCViZlAs6FbLYCfD7',
            access_token_secret: 'm2mAZqaa7POiCgkr32pMpGB7ZRhkjpRvzP1yW1M8wXW7a'
        });

        twitter.post('statuses/update', { status: status }, function(err, data, response) {
            console.log('tweeting: ' + status);
          //console.log(response);
          //console.log(data);
        })

    },
    initTwitterSearch: function(){

        console.log('insided initTwitterSearch');

        var userId = Meteor.userId();

        var tweetResults = Meteor.wrapAsync(getTweets);

        try{
            console.log('getting tweetResults for user:' + userId);
            var data = tweetResults(userId);
            console.log('inserting tweetResults' + data);

            var rowCount = TwitterSearches.find({userId: userId}).count();
            if (rowCount > 0){
                console.log('rowCount = ' + rowCount + ' - calling updateTweets');
                updateTweets(userId,data);

            } else {
                console.log('rowCount = ' + rowCount + ' - calling addTweets');
                addTweets(userId,data);
            }

          }
          catch(error){
            console.log("Error Getting Tweet for user" + userId, error);
          }

	}

});

    var getTweets = function(account, callback){

        //Tweet-Grab Code Goes Here.
          var twit = Meteor.npmRequire('twit');

          twitter = new twit({
            //   consumer_key: 'xIzXh2khYXaXezrlMNhbRcrIH',
            //   consumer_secret: 'uY68rYyStnSoLrvdPjLEKUO52A30eXNMwDZNir4fzESL00LaAH',
            //   access_token: '15161026-A1yqgGzk9DXPnUFywA176PlreCB5oaDk0byCctzXW',
            //   access_token_secret: '82q1ARhh2KMqXuorEf5eL9M9X5kdLSLnstWuLBvD4466n'
              consumer_key: 'v3h7ptVlRLLeJBKLvQRqT2iYm',
              consumer_secret: 'ZZdCW54Sx955OdPo6RKRIgsueahce2ea8jal2mmB1tYs0014z7',
              access_token: '2505613153-RD55v5dlB8txtPdTzsFzmdRCViZlAs6FbLYCfD7',
              access_token_secret: 'm2mAZqaa7POiCgkr32pMpGB7ZRhkjpRvzP1yW1M8wXW7a'
          });

          twitter.get('search/tweets',
            {q: '#pwopp'},
            function(error, tweets, response) {

             console.log(tweets);
             console.log('fetching twitter results');
             callback(error, tweets, response);

           });
    };

    var addTweets = function(userId, response){
        console.log('inside addTweets');

        TwitterSearches.insert({
        userId: userId,
        message: response,
        dateCreated: new Date(),
        dateUpdated: new Date()
        });
    };

    var updateTweets = function(userId, response){
        console.log('inside updateTweets');

        TwitterSearches.update(
        {
            userId: userId
        },
        {
            $set: {
                message: response,
                dateUpdated: new Date()
            }
        });
    };
