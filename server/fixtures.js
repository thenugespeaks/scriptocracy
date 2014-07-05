console.log("inside fixture: creating records into collection");

if (Tags.find().count() == 0)
{

	Tags.insert({
		tagName: 'Women',
		isAdmin: 1
	});
	Tags.insert({
		tagName: 'Writers of Color',
		isAdmin: 1
	});
	Tags.insert({
		tagName: 'Native Voices',
		isAdmin: 1
	});
	Tags.insert({
		tagName: 'LGBT',
		isAdmin: 1
	});
	Tags.insert({
		tagName: 'Asian American',
		isAdmin: 1
	});
	Tags.insert({
		tagName: 'African American',
		isAdmin: 1
	});
	Tags.insert({
		tagName: 'International',
		isAdmin: 1
	});
	Tags.insert({
		tagName: 'Full Length',
		isAdmin: 1
	});
	Tags.insert({
		tagName: 'One Act',
		isAdmin: 1
	});
	Tags.insert({
		tagName: 'Ten Minute Plays',
		isAdmin: 1
	});
	Tags.insert({
		tagName: 'Fee',
		isAdmin: 1
	});
	Tags.insert({
		tagName: 'No Fee',
		isAdmin: 1
	});
	Tags.insert({
		tagName: 'Prize',
		isAdmin: 1
	});
	Tags.insert({
		tagName: 'Conferences',
		isAdmin: 1
	});
	Tags.insert({
		tagName: 'Fellowship',
		isAdmin: 1
	});
	Tags.insert({
		tagName: 'Reading Series',
		isAdmin: 1
	});
	Tags.insert({
		tagName: 'Writers Group',
		isAdmin: 1
	});
}

if (WritingQuotes.find().count() == 0)
{

	WritingQuotes.insert({
		quotes: 'The road to hell is paved with works-in-progress.',
		quoteSource: 'Philip Roth',
		randomIndex: 1
	});

	WritingQuotes.insert({
		quotes: 'To gain your own voice, you have to forget about having it heard.',
		quoteSource: 'Allen Ginsberg',
		randomIndex: 2
	});

	WritingQuotes.insert({
		quotes: 'Before I write down one word, I have to have the character in my mind through and through. I must penetrate into the last wrinkle of his soul.',
		quoteSource: 'Henrik Ibsen',
		randomIndex: 3
	});

	WritingQuotes.insert({
		quotes: 'Dramatic action, therefore, is not with a view to the representation of character: character comes in as subsidiary to the actions.',
		quoteSource: 'Aristotle, Poetics',
		randomIndex: 4
	});

	WritingQuotes.insert({
		quotes: 'Get into the scene late, get out of the scene early.',
		quoteSource: 'David Mamet',
		randomIndex: 5
	});

	WritingQuotes.insert({
		quotes: "The last collaborator is your audience ... when the audience comes in, it changes the temperature of what you've written. Things that seem to work well -- work in a sense of carry the story forward and be integral to the piece -- suddenly become a little less relevant or a little less functional or a little overlong or a little overweight or a little whatever. And so you start reshaping from an audience.",
		quoteSource: 'Stephen Sondheim',
		randomIndex: 6
	});

	WritingQuotes.insert({
		quotes: 'One usually dislikes a play while writing it, but afterward it grows on one. Let others judge and make decisions.',
		quoteSource: 'Anton Chekhov',
		randomIndex: 7
	});

	WritingQuotes.insert({
		quotes: 'When I first started writing plays I couldn’t write good dialogue because I didn’t respect how black people talked. I thought that in order to make art out of their dialogue I had to change it, make it into something different. Once I learned to value and respect my characters, I could really hear them. I let them start talking.',
		quoteSource: 'August Wilson',
		randomIndex: 8
	});
	WritingQuotes.insert({
		quotes: 'The subject of drama is The Lie. At the end of the drama THE TRUTH -- which has been overlooked, disregarded, scorned, and denied -- prevails. And that is how we know the Drama is done.',
		quoteSource: 'David Mamet, Three Uses of the Knife',
		randomIndex: 9
	});
	WritingQuotes.insert({
		quotes: 'I definitely write from a need to try, in my own two hours, to right a wrong. My little play is inconsequential in terms of whether or not we have health care, but it may affect the way people who see the play think about the issue.',
		quoteSource: 'Lisa Loomer',
		randomIndex: 10
	});

	

}
/*
if (MyScripts.find().count() == 0)
{
	
	var now = new Date();
	var dnguyen = Meteor.users.findOne({username: 'thenugespeaks@gmail.com'});

	MyScripts.insert({
		title: 'Red Flamboyant',
		userId: dnguyen._id,
		type: 'full-length play',
		dateCreated: now,
		details: '',
		opportunities: [], opportunity: 0
	});

}



if (Opportunities.find().count() == 0)
{
	var now = new Date();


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
*/

/*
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
*/

//console.log("Opportunities num records = " + Opportunities.find().count());
//console.log("Post num records = " + Posts.find().count());
//console.log("Comments num records = " + Comments.find().count());