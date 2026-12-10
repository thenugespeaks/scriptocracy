
Meteor.methods({
    shortenUrl: function(url){
        var bitlyToken = '';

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
            consumer_key: '',
            consumer_secret: '',
            access_token: '',
            access_token_secret: ''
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
              consumer_key: '',
              consumer_secret: '',
              access_token: '',
              access_token_secret: ''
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
