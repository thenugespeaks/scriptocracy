// console.log("inside fixture: creating records into collection");
//
// if (Invitations.find().count() == 0)
// {
// 	var id = Meteor.users.findOne({username: 'administrator'})._id
// 	Invitations.insert({
// 		email: "admin@scriptocracy.net",
// 		status: "sent",
// 		invitationHost: id
// 	});
// 
// }
//
// if (ActorTags.find().count() == 0)
// {
// 		ActorTags.insert({
// 			tagName: 'Vietnamese',
// 			isAdmin: 1
// 		});
// 		ActorTags.insert({
// 			tagName: 'Filipino',
// 			isAdmin: 1
// 		});
// 		ActorTags.insert({
// 			tagName: 'Chinese',
// 			isAdmin: 1
// 		});
// 		ActorTags.insert({
// 			tagName: 'South Asian',
// 			isAdmin: 1
// 		});
// 		ActorTags.insert({
// 			tagName: 'Korean',
// 			isAdmin: 1
// 		});
// 		ActorTags.insert({
// 			tagName: 'Japanese',
// 			isAdmin: 1
// 		});
// 		ActorTags.insert({
// 			tagName: 'Ingenue',
// 			isAdmin: 1
// 		});
// 		ActorTags.insert({
// 			tagName: 'Lead',
// 			isAdmin: 1
// 		});
// }
// if (process.env.NODE_ENV != 'stage') {
//
// 	var mayiUserId = Meteor.users.find({'profile.name': 'mayi'}).fetch();
// 	//var mayiUserId = Meteor.users.find({'profile.name': 'Admin'}).fetch();
// 	/*
// 	if (mayiUserId == null) {
// 		console.log('cannot find mayi user id.  Fetching admin user instead');
// 		mayiUserId = Meteor.users.find({'profile.name': 'Admin'}).fetch();
// 	}*/
// 	//console.log('mayiUserId = ' + mayiUserId[0]._id);
//
//
// 		if (Actors.find().count() == 0)
// 		{
// 			Actors.insert({
// 			Gender: "F",
// 			FirstName: "Jolly",
// 			LastName: "Abraham",
// 			Email: "jollyabraham13@gmail.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "SA",
// 			AgeRange: "YA, A",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Ali",
// 			LastName: "Ahn",
// 			Email: "<aliahn03@yahoo.com>",
// 			Phone: "626-354-7886",
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: "Y, YA",
// 			Location: "LA",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Alton",
// 			LastName: "Alburo",
// 			Email: 0,
// 			Phone: 0,
// 			Website: "http://altonalburo.weebly.com/",
// 			EthnicRegion: "F",
// 			AgeRange: "Y, YA",
// 			Location: "NYC",
// 			Notes: "Bat (Flea Theater)",
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Raul",
// 			LastName: "Aranaa",
// 			Email: "raularanas@yahoo.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "F",
// 			AgeRange: "A",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Sora",
// 			LastName: "Baek",
// 			Email: 0,
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: 0,
// 			AgeRange: 0,
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Farah",
// 			LastName: "Bala",
// 			Email: "farahbala@gmail.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "SA",
// 			AgeRange: "YA",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Pun",
// 			LastName: "Bandhu",
// 			Email: "punbandhu@gmail.com",
// 			Phone: "917.327.1317",
// 			Website: 0,
// 			EthnicRegion: 0,
// 			AgeRange: 0,
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Michi",
// 			LastName: "Barall",
// 			Email: "mbarall@mac.com",
// 			Phone: "917-309-7154",
// 			Website: 0,
// 			EthnicRegion: "1/2 Japanese",
// 			AgeRange: "YA, A",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Purva",
// 			LastName: "Bedi",
// 			Email: "purvabedi1@gmail.com",
// 			Phone: 0,
// 			Website: "http://www.purvabedi.com/",
// 			EthnicRegion: "SA",
// 			AgeRange: "YA, A",
// 			Location: 0,
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Nilanjana",
// 			LastName: "Bose",
// 			Email: "onibose@gmail.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "SA",
// 			AgeRange: "Y, YA, A",
// 			Location: "NYC",
// 			Notes: "Juilliard, Hindi speaker",
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Rajesh",
// 			LastName: "Bose",
// 			Email: "rajesh@bose.name",
// 			Phone: "917-838-9909",
// 			Website: 0,
// 			EthnicRegion: "SA",
// 			AgeRange: "A",
// 			Location: "NYC/LA",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Mike",
// 			LastName: "Braun",
// 			Email: "hybridmichael@gmail.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "1/2 Korean",
// 			AgeRange: "YA",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Allison",
// 			LastName: "Buck",
// 			Email: "http://www.allisonbuck.com/contact.html",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "1/2 Chinese",
// 			AgeRange: "Y, YA",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Alexis",
// 			LastName: "Camins",
// 			Email: "alexiscamins@yahoo.com",
// 			Phone: "347-837-4728",
// 			Website: 0,
// 			EthnicRegion: "F",
// 			AgeRange: "YA",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Eric",
// 			LastName: "Chan",
// 			Email: 0,
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: 0,
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Emily C",
// 			LastName: "Chang",
// 			Email: "mangostickyrice@gmail.com",
// 			Phone: "646-373-2443",
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: "YA",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Yung-I",
// 			LastName: "Chang",
// 			Email: "yic206@nyu.edu",
// 			Phone: "480-217-9753",
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: "Y, YA",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Grant",
// 			LastName: "Chang",
// 			Email: "grantchangny@gmail.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: "YA",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Louis Ozawa",
// 			LastName: "Changchien",
// 			Email: "louis.changchien@gmail.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: "YA",
// 			Location: "LA",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Kimberly",
// 			LastName: "Chatterjee",
// 			Email: "kimberly.chatterjee@gmail.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "SA",
// 			AgeRange: "Y, YA",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "James",
// 			LastName: "Chen",
// 			Email: "jcchen3@yahoo.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: 0,
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Cindy",
// 			LastName: "Cheung",
// 			Email: "cindyc@nyc.rr.com",
// 			Phone: "917-712-0991",
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: "YA, A, W",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Ka-Ling",
// 			LastName: "Cheung",
// 			Email: 0,
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: 0,
// 			AgeRange: 0,
// 			Location: "NYC",
// 			Notes: "Wild Swans, ACT training",
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Meetu",
// 			LastName: "Chilana",
// 			Email: "meetu.chilana@gmail.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "SA",
// 			AgeRange: "YA, A",
// 			Location: 0,
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Tina",
// 			LastName: "Chilip",
// 			Email: "tinachilip@gmail.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "F",
// 			AgeRange: 0,
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Dustin",
// 			LastName: "Chinn",
// 			Email: "dustin.chinn@gmail.com",
// 			Phone: "917-509-9049",
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: "YA",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Katheen",
// 			LastName: "Choe",
// 			Email: 0,
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: 0,
// 			AgeRange: 0,
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Marcus",
// 			LastName: "Choi",
// 			Email: 0,
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: "YA, A",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Nick",
// 			LastName: "Choksi",
// 			Email: "nickchoksi@gmail.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "SA",
// 			AgeRange: "Y, YA",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Holly",
// 			LastName: "Chou",
// 			Email: "hollychou@gmail.com",
// 			Phone: "718-825-9338",
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: "Y, YA",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Andrew",
// 			LastName: "Christi",
// 			Email: 0,
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: 0,
// 			AgeRange: 0,
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Jackie",
// 			LastName: "Chung",
// 			Email: "jackiesc3@yahoo.com",
// 			Phone: "646-267-6014",
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: "Y, YA",
// 			Location: "LA",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Deborah",
// 			LastName: "Craig",
// 			Email: "bambooprincess@gmail.com",
// 			Phone: "917-863-7491",
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: "YA",
// 			Location: "LA",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Joel",
// 			LastName: "De La Fuente",
// 			Email: "jdlf@mac.com",
// 			Phone: "917-523-3624",
// 			Website: 0,
// 			EthnicRegion: "EA, F",
// 			AgeRange: "A",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Angel",
// 			LastName: "Desai",
// 			Email: "wapsara@hotmail.com",
// 			Phone: "212-592-4401",
// 			Website: 0,
// 			EthnicRegion: "F, 1/2 SA",
// 			AgeRange: "YA, A",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Sanjit",
// 			LastName: "DeSilva",
// 			Email: "sanjitdesilva@yahoo.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "SA",
// 			AgeRange: "YA",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Sharmila",
// 			LastName: "Devar",
// 			Email: "sharm327@yahoo.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "SA",
// 			AgeRange: "YA",
// 			Location: "LA",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Chris",
// 			LastName: "Doi",
// 			Email: "chrisdoi@gmail.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "1/2 Japanese",
// 			AgeRange: 0,
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Ron",
// 			LastName: "Domingo",
// 			Email: "ron@rondomingo.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "F",
// 			AgeRange: "A",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Siho",
// 			LastName: "Ellsmore",
// 			Email: "sihoellsmore@gmail.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "1/2 Japanese",
// 			AgeRange: "YA",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Ariel",
// 			LastName: "Estrada",
// 			Email: "arielestrada@mac.com",
// 			Phone: "(347) 581-3047",
// 			Website: 0,
// 			EthnicRegion: "F",
// 			AgeRange: "A",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Rona",
// 			LastName: "Figueroa",
// 			Email: 0,
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "F",
// 			AgeRange: "Y, YA",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Kim",
// 			LastName: "Fischer",
// 			Email: "mrkimfischer@gmail.com",
// 			Phone: "(510) 318-2550",
// 			Website: 0,
// 			EthnicRegion: 0,
// 			AgeRange: "YA",
// 			Location: 0,
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Bobby",
// 			LastName: "Foley",
// 			Email: "bobbyjfoley@gmail.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: 0,
// 			AgeRange: 0,
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Anitha",
// 			LastName: "Gandhi",
// 			Email: "anitha.gandhi@gmail.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "SA",
// 			AgeRange: "Y, YA",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Sam (Samrat)",
// 			LastName: "Ghosh",
// 			Email: "sam@samghosh.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "SA",
// 			AgeRange: "Y, YA",
// 			Location: "LA",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Vedant",
// 			LastName: "Gokhale",
// 			Email: "vgo444@gmail.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "SA",
// 			AgeRange: "YA",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Jojo",
// 			LastName: "Gonzalez",
// 			Email: "Jo2gyf@msn.com",
// 			Phone: "(347) 423-4399",
// 			Website: 0,
// 			EthnicRegion: "F",
// 			AgeRange: "A, W",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Cleo",
// 			LastName: "Gray",
// 			Email: "cleogray16@gmail.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: "Y, YA",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Jenny",
// 			LastName: "Greer",
// 			Email: "jenniferannegreer@gmail.com",
// 			Phone: "(347)581-0055",
// 			Website: "Reel: http://dl.dropbox.com/u/33598112/Jenny%2520Greer%2520Reel%2520FINAL2-QuickTime%2520H.264.mov",
// 			EthnicRegion: "1/2 Burmese, I think",
// 			AgeRange: "YA",
// 			Location: "NYC",
// 			Notes: "Actor's Access: http://resumes.actorsaccess.com/jennygreer, http://vimeo.com/25296368",
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Andrew",
// 			LastName: "Guilarte",
// 			Email: "andrewguilarte@yahoo.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "SA",
// 			AgeRange: "YA, A",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Deepti",
// 			LastName: "Gupta",
// 			Email: "deeptigupta.usa@gmail.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "SA",
// 			AgeRange: "YA, A",
// 			Location: "in LA?",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Kana",
// 			LastName: "Hatakeyama",
// 			Email: "Kana.hatakeyama@gmail.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: 0,
// 			AgeRange: 0,
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Rebecca",
// 			LastName: "Hirota",
// 			Email: "rebeccahirota@hotmail.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "1/2 Japanese",
// 			AgeRange: "YA",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Marcus",
// 			LastName: "Ho",
// 			Email: "mu1shu@yahoo.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "1/2 EA",
// 			AgeRange: "YA",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Wai Ching",
// 			LastName: "Ho",
// 			Email: "dougwai@aol.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: "A, W",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Jon",
// 			LastName: "Hoche",
// 			Email: "jonhoche@gmail.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "1/2 F",
// 			AgeRange: "YA",
// 			Location: "Touring",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Stephen",
// 			LastName: "Hu",
// 			Email: "nzstephen@gmail.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: "YA",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: 0,
// 			FirstName: "Stephanie",
// 			LastName: "Hsu",
// 			Email: "stephanieahsu@gmail.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: "Y, YA",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Susan",
// 			LastName: "Hyon",
// 			Email: "shyons@gmail.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: "YA",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Jennifer",
// 			LastName: "Ikeda",
// 			Email: "ikedaikedaikeda@gmail.com",
// 			Phone: "646-418-8304",
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: "YA, A",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Cindy",
// 			LastName: "Im",
// 			Email: "cindyim@gmail.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: "YA",
// 			Location: "NYC",
// 			Notes: "can sing",
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Daniel K.",
// 			LastName: "Isaac",
// 			Email: "daniel.k.isaac@gmail.com",
// 			Phone: "(714) 743-6699",
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: "YA",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Brooke",
// 			LastName: "Ishibashi",
// 			Email: "brooke.ishibashi@gmail.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: "Y, YA",
// 			Location: "NYC",
// 			Notes: "can sing",
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Ruy",
// 			LastName: "Iskandar",
// 			Email: "ruy.iskandar@gmail.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: 0,
// 			AgeRange: "Y, YA",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Sanjiv",
// 			LastName: "Jhaveri",
// 			Email: "SanjivSPK@aol.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "SA",
// 			AgeRange: "YA, A",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Christine Toy",
// 			LastName: "Johnson",
// 			Email: "ctoyj@aol.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: "A",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Francis",
// 			LastName: "Jue",
// 			Email: "fjue@aol.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: "A, W",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Paul",
// 			LastName: "Juhn",
// 			Email: "Pauljuhnnyc@yahoo.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: "YA",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Mahira",
// 			LastName: "Kakkar",
// 			Email: "mahirakakkar@gmail.com",
// 			Phone: "917-916-6192",
// 			Website: 0,
// 			EthnicRegion: "SA",
// 			AgeRange: "Y, YA",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Mia",
// 			LastName: "Katigbak",
// 			Email: "mia@naatco.org",
// 			Phone: "917-846-9230",
// 			Website: 0,
// 			EthnicRegion: "EA, F",
// 			AgeRange: "A",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Julienne Hanzelka",
// 			LastName: "Kim",
// 			Email: "hanzelkaj@mac.com",
// 			Phone: "917.453.5690",
// 			Website: 0,
// 			EthnicRegion: "1/2 EA",
// 			AgeRange: "YA, A",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Sue Jean",
// 			LastName: "Kim",
// 			Email: "sujeki@yahoo.com",
// 			Phone: "917-763-0941",
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: "YA",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Natalie",
// 			LastName: "Kim",
// 			Email: "natalie@nataliekim.com",
// 			Phone: 0,
// 			Website: "nataliekim.com",
// 			EthnicRegion: "EA",
// 			AgeRange: "Y, YA, A",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Peter",
// 			LastName: "Kim",
// 			Email: "peterkimpeterkim@gmail.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: "YA",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Jinn",
// 			LastName: "Kim",
// 			Email: "talym@abow3arrows.com",
// 			Phone: "(917) 664-8290",
// 			Website: 0,
// 			EthnicRegion: 0,
// 			AgeRange: "A",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Austin",
// 			LastName: "Ku",
// 			Email: 0,
// 			Phone: 0,
// 			Website: "www.austin-ku.com",
// 			EthnicRegion: "EA",
// 			AgeRange: "YA",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Glenn",
// 			LastName: "Kubota",
// 			Email: 0,
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: 0,
// 			AgeRange: "W",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Meera",
// 			LastName: "Kumbhani",
// 			Email: "meera.kumbhani@gmail.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "SA",
// 			AgeRange: "Y, YA",
// 			Location: "LA",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Kathleen",
// 			LastName: "Kwan",
// 			Email: 0,
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: 0,
// 			AgeRange: 0,
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Christopher",
// 			LastName: "Larkin",
// 			Email: "christopher.john.larkin@gmail.com",
// 			Phone: "(860) 918-2994",
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: "YA",
// 			Location: "LA",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Christine",
// 			LastName: "Lee",
// 			Email: 0,
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: "Y, YA",
// 			Location: "NYC",
// 			Notes: "Bat (Flea theater)",
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Greta",
// 			LastName: "Lee",
// 			Email: "greta.lee@gmail.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: "Y, YA",
// 			Location: "NYC",
// 			Notes: "Musical theater background",
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Kenneth",
// 			LastName: "Lee",
// 			Email: "ikennethlee@aol.com, kenlee903@aol.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: "YA",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Hoon",
// 			LastName: "Lee",
// 			Email: "onemonk@gmail.com",
// 			Phone: "(917) 589-6395",
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: "YA, A",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Mason",
// 			LastName: "Lee",
// 			Email: "mason.lee@nyu.edu",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: 0,
// 			Location: "NYC",
// 			Notes: "Can play the cello (with his penis)",
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Aurora",
// 			LastName: "Leonard",
// 			Email: "kaleonard@gmail.com",
// 			Phone: "703-434-1694",
// 			Website: "http://www.auroraleonard.com/",
// 			EthnicRegion: "1/2 F Hapa",
// 			AgeRange: "Y YA",
// 			Location: "NYC",
// 			Notes: "She can play young",
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Ken",
// 			LastName: "Leung",
// 			Email: "Onsmo@aol.com",
// 			Phone: "917-689-3855",
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: "YA, A",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Man Yin",
// 			LastName: "Li",
// 			Email: "myinli@yahoo.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: "A",
// 			Location: "NYC",
// 			Notes: "Mandarin, Cantonese, native English Speaker",
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Jennifer",
// 			LastName: "Lim",
// 			Email: "jenniferlimsong@me.com",
// 			Phone: "(646) 226-0711",
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: "YA",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Teresa",
// 			LastName: "Lim",
// 			Email: "teresa.avia.lim@gmail.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "EA, F",
// 			AgeRange: "Y, YA",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Christine",
// 			LastName: "Lin",
// 			Email: "christine2lin@gmail.com",
// 			Phone: "(847) 217-5817",
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: "YA",
// 			Location: "NYC",
// 			Notes: "Mandarin speaker, UCB improv comedy trained",
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Jodi",
// 			LastName: "Lin",
// 			Email: "dreamingborte@me.com, dreamingborte@gmail.com,\ngoogoomadonna@gmail.com",
// 			Phone: "646-528-6025",
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: "Y, YA",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Angela",
// 			LastName: "Lin",
// 			Email: "angela@angelalin.com",
// 			Phone: "(917) 617-6400",
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: "YA",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Tess",
// 			LastName: "Lina",
// 			Email: "tess.lina@gmail.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "F",
// 			AgeRange: "YA, A",
// 			Location: "LA",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Jose",
// 			LastName: "Llana",
// 			Email: "DearJoseLlana@aol.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "F",
// 			AgeRange: "YA",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Jodi",
// 			LastName: "Long",
// 			Email: "bigbuddhab@aol.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: "A",
// 			Location: "LA",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Doan",
// 			LastName: "Ly",
// 			Email: "doanimal.ly@gmail.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: "YA",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Alexander",
// 			LastName: "Lydon",
// 			Email: "alexmlydon@outlook.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "1/2 EA",
// 			AgeRange: "YA",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Mel",
// 			LastName: "Maghuyop",
// 			Email: 0,
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "F",
// 			AgeRange: "YA",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Jake",
// 			LastName: "Manabat",
// 			Email: 0,
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: 0,
// 			AgeRange: 0,
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Kate",
// 			LastName: "Marley",
// 			Email: 0,
// 			Phone: 0,
// 			Website: "http://www.kate-marley.com/",
// 			EthnicRegion: "EA",
// 			AgeRange: "Y, YA",
// 			Location: "NYC",
// 			Notes: "can sing (also, music direct); used to be known as Katie Peters",
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Omar",
// 			LastName: "Maskati",
// 			Email: 0,
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "SA",
// 			AgeRange: "Y, YA",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Nina",
// 			LastName: "Mehta",
// 			Email: "nina.m.mehta@gmail.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "SA",
// 			AgeRange: 0,
// 			Location: 0,
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Jo",
// 			LastName: "Mei",
// 			Email: "jo.mei7@gmail.com",
// 			Phone: "401-241-8868",
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: "YA",
// 			Location: "LA",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "KK",
// 			LastName: "Moggie",
// 			Email: "kkm2107@columbia.edu",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: 0,
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Ron",
// 			LastName: "Nakahara",
// 			Email: "rnfb@mindspring.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: 0,
// 			AgeRange: 0,
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Alfredo",
// 			LastName: "Narciso",
// 			Email: "alfredo.narciso@gmail.com",
// 			Phone: "917-309-1815",
// 			Website: 0,
// 			EthnicRegion: "1/2 F",
// 			AgeRange: "YA",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Mariana",
// 			LastName: "Newhard",
// 			Email: "mariananewhard@yahoo.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "1/2 F",
// 			AgeRange: "YA, A",
// 			Location: 0,
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Devin",
// 			LastName: "Norik",
// 			Email: "devin.norik@gmail.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: 0,
// 			AgeRange: 0,
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Olivia",
// 			LastName: "Oguma",
// 			Email: "OliOguma@aol.com",
// 			Phone: "646-765-0524",
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: "Y, YA",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Diana",
// 			LastName: "Oh",
// 			Email: "ohyeadiana@gmail.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: "YA",
// 			Location: "NYC",
// 			Notes: "Musical theater background",
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Eugene",
// 			LastName: "Oh",
// 			Email: "eugenejoh@gmail.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: "Y, YA",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Maria Christina",
// 			LastName: "Oliveras",
// 			Email: "mcoliveras@yahoo.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "1/2 filipina",
// 			AgeRange: "YA",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Jeffrey",
// 			LastName: "Omura",
// 			Email: 0,
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: 0,
// 			AgeRange: 0,
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Joy",
// 			LastName: "Osmanski",
// 			Email: "joyosmanski@me.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: "Y, YA",
// 			Location: "LA",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Andy",
// 			LastName: "Pang",
// 			Email: "panger66@gmail.com",
// 			Phone: "(917) 304-3026",
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: "A",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Hetienne",
// 			LastName: "Park",
// 			Email: 0,
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: "Y, YA, A",
// 			Location: 0,
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Matthew",
// 			LastName: "Park",
// 			Email: "gunn.park@gmail.com",
// 			Phone: "917-407-9444",
// 			Website: 0,
// 			EthnicRegion: "1/2 EA",
// 			AgeRange: "YA",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Steve",
// 			LastName: "Park",
// 			Email: "sparkfield@verizon.net",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: "A",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Jiehae",
// 			LastName: "Park",
// 			Email: "jiehaep@gmail.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: 0,
// 			AgeRange: 0,
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Bhavesh",
// 			LastName: "Patel",
// 			Email: "bhavrpatel@gmail.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "SA",
// 			AgeRange: "YA",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Deepa",
// 			LastName: "Purohit",
// 			Email: "deepa92@mac.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "SA",
// 			AgeRange: "YA",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Ruibo",
// 			LastName: "Qian",
// 			Email: 0,
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: "Y, YA",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Samantha",
// 			LastName: "Quan",
// 			Email: "sammy.quan@gmail.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: "Y, YA",
// 			Location: "LA",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Archana",
// 			LastName: "Rajan",
// 			Email: "archanarajan822@gmail.com",
// 			Phone: "845-367-2945",
// 			Website: 0,
// 			EthnicRegion: "SA",
// 			AgeRange: "YA",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Gita",
// 			LastName: "Reddy",
// 			Email: "heddathehopper@mindspring.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "1/2 SA, 1/2 F",
// 			AgeRange: "A",
// 			Location: "LA",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Sena H.",
// 			LastName: "Rich",
// 			Email: 0,
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: 0,
// 			AgeRange: 0,
// 			Location: "LA",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Brian",
// 			LastName: "Rivera",
// 			Email: "briveract@gmail.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "F",
// 			AgeRange: "YA, A",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Eileen",
// 			LastName: "Rivera",
// 			Email: "eileenlrivera@gmail.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "F",
// 			AgeRange: "YA, A",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "James",
// 			LastName: "Saito",
// 			Email: "jsaito@aol.com",
// 			Phone: "917-776-5716",
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: "A, W",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Jeanne",
// 			LastName: "Sakata",
// 			Email: "jeannesak@aol.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: "A",
// 			Location: "LA",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Debargo",
// 			LastName: "Sanyal",
// 			Email: "debargo80@hotmail.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "1/2 SA",
// 			AgeRange: "YA",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Jon Norman",
// 			LastName: "Schneider",
// 			Email: "yesjonnorman@hotmail.com",
// 			Phone: "(646) 734-4290",
// 			Website: 0,
// 			EthnicRegion: "F",
// 			AgeRange: "Y, YA",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Maureen",
// 			LastName: "Sebastian",
// 			Email: "<maureensebastian@me.com>",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "F",
// 			AgeRange: "Y, YA",
// 			Location: "LA",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Thom",
// 			LastName: "Sesma",
// 			Email: 0,
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "M",
// 			AgeRange: "A; W",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Shetal",
// 			LastName: "Shah",
// 			Email: "shetalw1e@gmail.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "SA",
// 			AgeRange: "YA",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Imran",
// 			LastName: "Sheik",
// 			Email: "imran.w.sheikh@gmail.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "SA",
// 			AgeRange: "Y, YA",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Nandita",
// 			LastName: "Shenoy",
// 			Email: "nandita@nanditashenoy.com",
// 			Phone: "646-331-4231",
// 			Website: 0,
// 			EthnicRegion: "SA",
// 			AgeRange: "Y, YA",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "David",
// 			LastName: "Shih",
// 			Email: "DavidShihNY@gmail.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: "YA, A",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Sophia",
// 			LastName: "Skiles",
// 			Email: "sophiaskiles@gmail.com",
// 			Phone: "917-669-6960",
// 			Website: 0,
// 			EthnicRegion: "1/2 F",
// 			AgeRange: "A",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Pearl",
// 			LastName: "Sun",
// 			Email: 0,
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: 0,
// 			AgeRange: 0,
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Bonna",
// 			LastName: "Tek",
// 			Email: 0,
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "Cambodian",
// 			AgeRange: 0,
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Paco",
// 			LastName: "Tolson",
// 			Email: "michaelpaco@yahoo.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: 0,
// 			AgeRange: 0,
// 			Location: "LA",
// 			Notes: "He's not Asian Am. but Qui wrote him a pass",
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Saori",
// 			LastName: "Tsukada",
// 			Email: "saoriangela@gmail.com",
// 			Phone: "646-284-3214",
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: "YA, A",
// 			Location: "NYC",
// 			Notes: "Incubator Arts Project:  Hoi Polloi's All Hands (March '12)",
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Kurt",
// 			LastName: "Uy",
// 			Email: "uy_kurt@hotmail.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "F",
// 			AgeRange: 0,
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Ching",
// 			LastName: "Valdes",
// 			Email: "claudiarosa@rcn.com",
// 			Phone: "(212) 714-1491",
// 			Website: 0,
// 			EthnicRegion: "F",
// 			AgeRange: "A, W",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Manasa",
// 			LastName: "Vedula",
// 			Email: "mvedula89@gmail.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "SA",
// 			AgeRange: 0,
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Nitya",
// 			LastName: "Vidyasagar",
// 			Email: "nityavidyasagar@gmail.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "SA",
// 			AgeRange: "Y, YA",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Kristin",
// 			LastName: "Villanueva",
// 			Email: 0,
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: 0,
// 			AgeRange: 0,
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Moses",
// 			LastName: "Villarama",
// 			Email: "zerolimit@mac.com",
// 			Phone: "(917) 287-7724",
// 			Website: 0,
// 			EthnicRegion: "F",
// 			AgeRange: "YA, A",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Tiffany",
// 			LastName: "Villarin",
// 			Email: 0,
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "F",
// 			AgeRange: 0,
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Amy",
// 			LastName: "Waschke",
// 			Email: "awaschke@gmail.com",
// 			Phone: "(917) 650-7350",
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: "Y, YA",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Constance",
// 			LastName: "Wu",
// 			Email: 0,
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: 0,
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Johnny",
// 			LastName: "Wu",
// 			Email: 0,
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: 0,
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Jade",
// 			LastName: "Wu",
// 			Email: "ja5wu@earthlink.net",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: "A",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "James",
// 			LastName: "Yaegashi",
// 			Email: "jyaegashi@gmail.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: "YA",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Rob",
// 			LastName: "Yang",
// 			Email: 0,
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: 0,
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "F",
// 			FirstName: "Stacey",
// 			LastName: "Yen",
// 			Email: "yenstacey@gmail.com",
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "1/2 EA",
// 			AgeRange: 0,
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Brent",
// 			LastName: "Yoshikami",
// 			Email: 0,
// 			Phone: 0,
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: 0,
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Ryun",
// 			LastName: "Yu",
// 			Email: "ryun.yu@gmail.com",
// 			Phone: "818-943-1897",
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: "YA, A",
// 			Location: "LA",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
// 		Actors.insert({
// 			Gender: "M",
// 			FirstName: "Henry",
// 			LastName: "Yuk",
// 			Email: "HYBKLYN@nyc.rr.com",
// 			Phone: "718-625-2680",
// 			Website: 0,
// 			EthnicRegion: "EA",
// 			AgeRange: "A, W",
// 			Location: "NYC",
// 			Notes: 0,
// 			ownerId: mayiUserId
// 		});
//
// 		}
// }
//
// if (Tags.find().count() == 0)
// {
//
// 	Tags.insert({
// 		tagName: 'Women',
// 		isAdmin: 1
// 	});
// 	Tags.insert({
// 		tagName: 'Writers of Color',
// 		isAdmin: 1
// 	});
// 	Tags.insert({
// 		tagName: 'Native Voices',
// 		isAdmin: 1
// 	});
// 	Tags.insert({
// 		tagName: 'LGBT',
// 		isAdmin: 1
// 	});
// 	Tags.insert({
// 		tagName: 'Asian American',
// 		isAdmin: 1
// 	});
// 	Tags.insert({
// 		tagName: 'African American',
// 		isAdmin: 1
// 	});
// 	Tags.insert({
// 		tagName: 'International',
// 		isAdmin: 1
// 	});
// 	Tags.insert({
// 		tagName: 'Full Length',
// 		isAdmin: 1
// 	});
// 	Tags.insert({
// 		tagName: 'One Act',
// 		isAdmin: 1
// 	});
// 	Tags.insert({
// 		tagName: 'Ten Minute Plays',
// 		isAdmin: 1
// 	});
// 	Tags.insert({
// 		tagName: 'Fee',
// 		isAdmin: 1
// 	});
// 	Tags.insert({
// 		tagName: 'No Fee',
// 		isAdmin: 1
// 	});
// 	Tags.insert({
// 		tagName: 'Prize',
// 		isAdmin: 1
// 	});
// 	Tags.insert({
// 		tagName: 'Conferences',
// 		isAdmin: 1
// 	});
// 	Tags.insert({
// 		tagName: 'Fellowship',
// 		isAdmin: 1
// 	});
// 	Tags.insert({
// 		tagName: 'Reading Series',
// 		isAdmin: 1
// 	});
// 	Tags.insert({
// 		tagName: 'Writers Group',
// 		isAdmin: 1
// 	});
// }
//
// if (WritingQuotes.find().count() == 0)
// {
//
// 	WritingQuotes.insert({
// 		quotes: 'The road to hell is paved with works-in-progress.',
// 		quoteSource: 'Philip Roth',
// 		randomIndex: 1
// 	});
//
// 	WritingQuotes.insert({
// 		quotes: 'To gain your own voice, you have to forget about having it heard.',
// 		quoteSource: 'Allen Ginsberg',
// 		randomIndex: 2
// 	});
//
// 	WritingQuotes.insert({
// 		quotes: 'Before I write down one word, I have to have the character in my mind through and through. I must penetrate into the last wrinkle of his soul.',
// 		quoteSource: 'Henrik Ibsen',
// 		randomIndex: 3
// 	});
//
// 	WritingQuotes.insert({
// 		quotes: 'Dramatic action, therefore, is not with a view to the representation of character: character comes in as subsidiary to the actions.',
// 		quoteSource: 'Aristotle, Poetics',
// 		randomIndex: 4
// 	});
//
// 	WritingQuotes.insert({
// 		quotes: 'Get into the scene late, get out of the scene early.',
// 		quoteSource: 'David Mamet',
// 		randomIndex: 5
// 	});
//
// 	WritingQuotes.insert({
// 		quotes: "The last collaborator is your audience ... when the audience comes in, it changes the temperature of what you've written. Things that seem to work well -- work in a sense of carry the story forward and be integral to the piece -- suddenly become a little less relevant or a little less functional or a little overlong or a little overweight or a little whatever. And so you start reshaping from an audience.",
// 		quoteSource: 'Stephen Sondheim',
// 		randomIndex: 6
// 	});
//
// 	WritingQuotes.insert({
// 		quotes: 'One usually dislikes a play while writing it, but afterward it grows on one. Let others judge and make decisions.',
// 		quoteSource: 'Anton Chekhov',
// 		randomIndex: 7
// 	});
//
// 	WritingQuotes.insert({
// 		quotes: 'When I first started writing plays I couldn’t write good dialogue because I didn’t respect how black people talked. I thought that in order to make art out of their dialogue I had to change it, make it into something different. Once I learned to value and respect my characters, I could really hear them. I let them start talking.',
// 		quoteSource: 'August Wilson',
// 		randomIndex: 8
// 	});
// 	WritingQuotes.insert({
// 		quotes: 'The subject of drama is The Lie. At the end of the drama THE TRUTH -- which has been overlooked, disregarded, scorned, and denied -- prevails. And that is how we know the Drama is done.',
// 		quoteSource: 'David Mamet, Three Uses of the Knife',
// 		randomIndex: 9
// 	});
// 	WritingQuotes.insert({
// 		quotes: 'I definitely write from a need to try, in my own two hours, to right a wrong. My little play is inconsequential in terms of whether or not we have health care, but it may affect the way people who see the play think about the issue.',
// 		quoteSource: 'Lisa Loomer',
// 		randomIndex: 10
// 	});
//
//
//
// }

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
*/

//
// if (Opportunities.find().count() == 0)
// {
// 	var now = new Date();
//
//
// 	Opportunities.insert({
// 		title: 'Oniell',
// 		url: 'http://meteor.com',
// 		deadline: new Date(),
// 		submitted: new Date(),
// 		message: '',
// 		commentsCount: 0,
// 		upvoters: [], votes: 0,
// 		watchers: [], watches: 0
// 	});
//
//
//
// }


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
