Template.postsList.helpers({
	postsWithRank: function(){
		this.posts.rewind();
		return this.posts.map(function(posts, index, cursor) {
			posts._rank = index;
			return posts;
		});
	},
	hasMorePosts: function() {
		this.posts.rewind();
		return Router.current().limit() == this.posts.fetch().length;
	}
	
});
/*
console.log("calling email");

Meteor.call('sendEmail',{
    to: 'thenugespeaks@gmail.com',
    from: 'postmaster@scriptocracy.net',
    subject: 'Hello from scriptocracy.net',
    text: 'Mailgun is totally awesome for sending emails!',
    html: 'With meteor it&apos;s easy to set up <strong>HTML</strong> <span style="color:red">emails</span> too.'
  });
console.log("Email sent from client");
*/