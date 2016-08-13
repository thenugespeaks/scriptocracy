
UI.registerHelper('pluralize', function(n, thing) {
  // fairly stupid pluralizer
  if (n === 1) {
    return '1 ' + thing;
  } else {
    return n + ' ' + thing + 's';
  }
  return true;
});

UI.registerHelper("groupElements", function(divName, itemName){
    var groups = {};
    $('.'+divName).each(function () {
        var className = this.className.match(/(itemName\d+)/)[1],
            $group = groups[className];
        if (!$group) {
            $group = $('<div />', {
                'class': 'group'
            }).insertAfter(this);
            groups[className] = $group;
        }
        $group.append(this);
    })

});

UI.registerHelper('initToolTips', function() {
    Meteor.defer(function() {
        $('[data-toggle="tooltip"]').tooltip();
    });
});

UI.registerHelper('getToday', function() {
  if (moment) {
			return moment(new Date()).format('MM/DD/YYYY');
		}
		else {
			return new Date();
		}
});

UI.registerHelper('formatDate', function(datetime) {
  if (moment) {
			return moment(datetime).format('MM/DD/YYYY');
		}
		else {
			return datetime;
		}
});

UI.registerHelper('formatDateTime', function(datetime) {
  if (moment) {
			return moment(datetime).format('MM/DD/YYYY hh:mm:ss');
		}
		else {
			return datetime;
		}
});

UI.registerHelper('formatVerboseDate', function(datetime) {
  if (moment) {
			return moment(datetime).format('dddd, MMMM Do YYYY');
		}
		else {
			return datetime;
		}
});

UI.registerHelper('getMonth', function(datetime) {
  if (moment) {
			return moment(datetime).format('MMMM');
		}
		else {
			return datetime;
		}
});

UI.registerHelper('getDay', function(datetime) {
  if (moment) {
			return moment(datetime).format('DD');
		}
		else {
			return datetime;
		}
});

UI.registerHelper('getYear', function(datetime) {
  if (moment) {
			return moment(datetime).format('YYYY');
		}
		else {
			return datetime;
		}
});

UI.registerHelper('timeAgo', function(datetime) {
  if (moment) {
			return moment(datetime).startOf('day').fromNow();
		}
		else {
			return datetime;
		}
});

UI.registerHelper('dateDiff', function(startDate, endDate) {

	  var ndays;
	  var tv1 = startDate.valueOf();  // msec since 1970
	  var tv2 = endDate.valueOf();

	  ndays = (tv2 - tv1) / 1000 / 86400;
	  ndays = Math.round(ndays - 0.5);
	  return ndays;

});

UI.registerHelper('getUserId', function() {

	return Meteor.userId();

});


UI.registerHelper('isUserAdmin', function() {

	if (Meteor.user())
		{
			var userEmail = Meteor.user().emails[0].address;

			if (userEmail == 'admin@scriptocracy.com' || userEmail == 'admin@scriptocracy.net') {
				console.log("isadmin: " + userEmail);
				return true;
			} else return false;

		}

});

UI.registerHelper('isLoggedIn', function() {

	if (!(Meteor.loggingIn() || Meteor.user())) {
          /*
          Notify.setError(__('Please login.'));
          this.render('login');
          this.stop();
          */
          return false;
        }
        else return true;

});




/*
UI.registerHelper('hasCasting', function() {

    var hasCasting =  false;
    hasCasting = Meteor.users.findOne({_id: Meteor.userId()}).profile.hasCasting;

    if (hasCasting == true) {
        return true;
    } else { return false;}

});

UI.registerHelper('hasWriting', function() {

    var hasWriting =  false;

    hasWriting = Meteor.users.findOne({_id: Meteor.userId()}).profile.hasWriting;

    if (hasWriting == true) {
        return true;
    } else { return false;}

});
*/
