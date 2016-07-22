TwitterSearches = new Meteor.Collection('twitterSearches');

Meteor.methods({
    twitterInsert: function() {
        var twit = Meteor.npmRequire('twit');
		var user = Meteor.user();

        console.log('inside twitter insert');

        twitter = new twit({
            consumer_key: 'xIzXh2khYXaXezrlMNhbRcrIH',
            consumer_secret: 'uY68rYyStnSoLrvdPjLEKUO52A30eXNMwDZNir4fzESL00LaAH',
            access_token: '15161026-A1yqgGzk9DXPnUFywA176PlreCB5oaDk0byCctzXW',
            access_token_secret: '82q1ARhh2KMqXuorEf5eL9M9X5kdLSLnstWuLBvD4466n'
        });

        twitter.get('search/tweets', {q: '#pwopp'}, function(error, tweets, response) {
           console.log(tweets);
           return tweets;

        //    var recCount = TwitterSearches.find({userId: user._id}).count();
        //    console.log('recCount = ' + recCount);
           //
        //    if (recCount > 0){
        //        //record exists, do udpate
        //        console.log('record exists, do udpate');
        //        TwitterSearches.update( { userId: user._id }, { $set: { twitterResults: twitterAttributes.results, dateCreated: twitterAttributes.dateCreated }} );
           //
        //    } else {
        //        //record doesn't exist, add new
        //        console.log('record doesnt exist, add new');
        //        var twitterId = TwitterSearches.insert(tweets);
        //        return twitterId;
        //    }


         });

	}

});
