Meteor.methods({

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
              consumer_key: 'xIzXh2khYXaXezrlMNhbRcrIH',
              consumer_secret: 'uY68rYyStnSoLrvdPjLEKUO52A30eXNMwDZNir4fzESL00LaAH',
              access_token: '15161026-A1yqgGzk9DXPnUFywA176PlreCB5oaDk0byCctzXW',
              access_token_secret: '82q1ARhh2KMqXuorEf5eL9M9X5kdLSLnstWuLBvD4466n'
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
