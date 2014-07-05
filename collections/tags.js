Tags = new Meteor.Collection('tags');

Meteor.methods({
	tags: function(tagAttributes) {
		var user = Meteor.user();
		//var quote = WritingQuotes.findOne(commentAttributes.writingQuoteId);
		var indexNum = Tags.find().count();

		
		//ensure the user is logged in
		//test comment nitrous
		if (!user)
			throw new Meteor.Error(401, "You need to login to add a tag");

		if (!quoteAttributes.body)
			throw new Meteor.Error(422, "Please write some content");


		tagsData = _.extend(_.pick(tagAttributes, 'tagName', 'isAdmin'), {
			tagName: tagAttributes.tagName,
			isAdmin: quoteAttributes.isAdmin
		});


		var tagId = Tags.insert(tagsData);
		return tagId;

	}

});
