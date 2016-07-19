Meteor.methods({

    initTwitterSearch: function(){
        var twit = Meteor.npmRequire('twit');

        twitter = new twit({
            consumer_key: 'xIzXh2khYXaXezrlMNhbRcrIH',
            consumer_secret: 'uY68rYyStnSoLrvdPjLEKUO52A30eXNMwDZNir4fzESL00LaAH',
            access_token: '15161026-A1yqgGzk9DXPnUFywA176PlreCB5oaDk0byCctzXW',
            access_token_secret: '82q1ARhh2KMqXuorEf5eL9M9X5kdLSLnstWuLBvD4466n'
        });


            twitter.get('search/tweets', {q: '#pwopp'}, function(error, tweets, response) {

               console.log(tweets);

               var twitterProperties = {
       			twitterResults: tweets
       		   }



      //  		Meteor.call('twitterInsert', twitterProperties,
      //  			Meteor.bindEnvironment(function(error, id) {
      //  				if (error) {
      //  					//display error to user
      //  					throwError(error.reason);
            //
      //  					if (error.error === 302)
      //  						console.error(error.details);
      //  				}
      //  				else {
            //
      //  					console.log('inserted/updated twitter feed');
      //  				}
      //  			}
            // ));


           });



	}

});
