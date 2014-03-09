Template.opportunityItem.helpers({
	ownOpp: function() {
		return this.userId == Meteor.userId();
	},
	domain: function() {
		var a = document.createElement('a');
		a.href = this.url;
		return a.hostname;
	},
	formatDate: function(datetime){
		if (moment) {
			return moment(datetime).format('MM/DD/YYY');
		}
		else {
			return datetime;
		}
	},
	timeAgo: function(datetime){
		if (moment) {
			return moment(datetime).startOf('day').fromNow();
		}
		else {
			return datetime;
		}
	},
	watchClass: function() {
	var userId = Meteor.userId();
	if (userId && !_.include(this.watchers, userId)) {
		return 'btn -primary watchable';
	} else {
		return 'disabled';
	}
}
	/*
	commentsCount: function() {
		return Comments.find({postId: this._id}).count();
	}
	*/
});

Template.opportunityItem.rendered = function(){
  // animate opportunity from previous position to new position
  var instance = this;
  var rank = instance.data._rank;
  var $this = $(this.firstNode);
  var oppHeight = 80;
  var newPosition = rank * oppHeight;
  // if element has a currentPosition (i.e. it's not the first ever render)
  if (typeof(instance.currentPosition) !== 'undefined') {
    var previousPosition = instance.currentPosition;
    // calculate difference between old position and new position and send element there
    var delta = previousPosition - newPosition;
    $this.css("top", delta + "px");
  } else {
    // it's the first ever render, so hide element
    $this.addClass("invisible");
  }
  // let it draw in the old position, then..
  Meteor.defer(function() {
    instance.currentPosition = newPosition;
    // bring element back to its new original position
    $this.css("top",  "0px").removeClass("invisible");
  }); 
};

Template.opportunityItem.events({
	'click .watchable': function(e) {
		e.preventDefault();
		Meteor.call('watchOpp', this._id);
	}
});