Handlebars.registerHelper('pluralize', function(n, thing) {
  // fairly stupid pluralizer
  if (n === 1) {
    return '1 ' + thing;
  } else {
    return n + ' ' + thing + 's';
  }
});

Handlebars.registerHelper('formatDate', function(datetime) {
  if (moment) {
			return moment(datetime).format('MM/DD/YYYY');
		}
		else {
			return datetime;
		}
});

Handlebars.registerHelper('timeAgo', function(datetime) {
  if (moment) {
			return moment(datetime).startOf('day').fromNow();
		}
		else {
			return datetime;
		}
});
