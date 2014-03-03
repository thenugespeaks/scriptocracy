console.log("inside fixture: creating records into collection");


if (MyScripts.find().count() == 0)
{
	
	var now = new Date().getTime();
	var dnguyen = Meteor.users.findOne({username: 'thenugespeaks@gmail.com'});

	MyScripts.insert({
		title: 'Red Flamboyant',
		userId: dnguyen._id,
		type: 'full-length play',
		dateCreated: now - 10 * 3600 * 1000,
		details: '',
		opportunities: [], opportunity: 0
	});

}



if (Opportunities.find().count() == 0)
{
	var now = new Date().getTime();


	Opportunities.insert({
		title: 'Oniell',
		url: 'http://meteor.com',
		deadline: new Date(),
		submitted: new Date(),
		message: '',
		commentsCount: 0,
		upvoters: [], votes: 0,
		watchers: [], watches: 0
	});



}

if (Posts.find().count() == 0)
{
	var now = new Date().getTime();

	//create two users
	var tomId = Meteor.users.insert({
		profile: {name: 'Tom Coleman'}
	});
	var tom = Meteor.users.findOne(tomId);

	var sachaId = Meteor.users.insert({
		profile: {name: 'Sacha Greif'}
	});
	var sacha = Meteor.users.findOne(sachaId);

	var telescopeId = Posts.insert({
		title: 'Introducing-telescope',
		userId: sacha._id,
		author: sacha.profile.name,
		url: 'http://sachagreif.com/introducing-telescope',
		deadline: null,
		submitted: now - 7 * 3600 *1000,
		commentsCount: 2,
		upvoters: [], votes: 0
	});

	Comments.insert({
		postId: telescopeId,
		userId: tom._id,
		author: tom.profile.name,
		submitted: now - 5 * 3600 * 1000,
		body: 'Interesting project Sacha, can i get involved?' 
	});
	Comments.insert({
		postId: telescopeId,
		userId: sacha._id,
		author: sacha.profile.name,
		submitted: now - 3 * 3600 * 1000,
		body: 'You sure can Tom!' 
	});

	Posts.insert({
		title: 'Meteor',
		userId: tom._id,
		author: tom.profile.name,
		url: 'http://meteor.com',
		submitted: now - 10 * 3600 * 1000,
		commentsCount: 0,
		upvoters: [], votes: 0
	});


	Posts.insert({
		title: 'The Meteor Book',
		userId: tom._id,
		author: tom.profile.name,
		url: 'http://themeteor-book.com',
		deadline: null,
		submitted: now - 12 * 3600 * 1000,
		commentsCount: 0,
		upvoters: [], votes: 0
	});

	for (var i = 0; i < 10; i++) {
		Posts.insert({
			title: 'Test post #' + i,
			author: sacha.profile.name,
			userId: sacha._id,
			url: 'http://google.com/?q=test-' + i,
			deadline: null,
			submitted: now - i * 3600 * 1000,
			commentsCount: 0
		});
	}

}

console.log("Opportunities num records = " + Opportunities.find().count());
console.log("Post num records = " + Posts.find().count());
console.log("Comments num records = " + Comments.find().count());