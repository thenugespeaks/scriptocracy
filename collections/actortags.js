ActorTags = new Meteor.Collection('actortags');

Meteor.methods({
	actortags: function(tagAttributes) {
		var user = Meteor.user();
		//var quote = WritingQuotes.findOne(commentAttributes.writingQuoteId);
		var indexNum = ActorTags.find().count();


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


		var tagId = ActorTags.insert(tagsData);
		return tagId;

	}

});
