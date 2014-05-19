WritingQuotes = new Meteor.Collection('writingquotes');

Meteor.methods({
	writingQuote: function(quoteAttributes) {
		var user = Meteor.user();
		//var quote = WritingQuotes.findOne(commentAttributes.writingQuoteId);
		var indexNum = WritingQuotes.find().count();

		
		//ensure the user is logged in
		//test comment nitrous
		if (!user)
			throw new Meteor.Error(401, "You need to login to submit a quote");

		if (!quoteAttributes.body)
			throw new Meteor.Error(422, "Please write some content");


		writingQuote = _.extend(_.pick(quoteAttributes, 'writingQuoteId', 'body', 'writingSource'), {
			quotes: quoteAttributes.body,
			quoteSource: quoteAttributes.writingSource,
			randomIndex: indexNum + 1
		});


		var writingQuoteId = WritingQuotes.insert(writingQuote);
		return writingQuoteId;

	}

});
