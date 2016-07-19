TwitterSearches = new Meteor.Collection('twitterSearches');

Meteor.methods({
    twitterInsert: function(twitterAttributes) {
		var user = Meteor.user();

        console.log('inside twitter insert');

		twitterData = _.extend(_.pick(twitterAttributes), {
			userId: user._id,
			twitterResults: twitterAttributes.results,
            dateCreated: new Date()
		});

        var recCount = TwitterSearches.find({userId: user._id}).count();
        console.log('recCount = ' + recCount);

        if (recCount > 0){
            //record exists, do udpate
            console.log('record exists, do udpate');
            TwitterSearches.update( { userId: user._id }, { $set: { twitterResults: twitterAttributes.results, dateCreated: twitterAttributes.dateCreated }} );

        } else {
            //record doesn't exist, add new
            console.log('record doesnt exist, add new');
            var twitterId = TwitterSearches.insert(twitterData);
            return twitterId;
        }

	}

});
