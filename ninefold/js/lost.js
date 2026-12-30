/* sent here from a product address that does not match a piece: say so */
if(new URLSearchParams(location.search).has('piece'))$('lostP').textContent='We do not have a piece at that address. The whole range is eighteen pieces, so it is quick to look through.';
