Sys = {};

Sys.events = ['onbeforeunload', 'oncontextmenu', 'onfocus', 'onkeydown', 'onkeyup', 'onmousedown', 'onmouseup', 'onmousewheel', 'onunload', 'onwheel'];

Sys.Quit = function()
{
	if (Sys.frame != null)
		clearInterval(Sys.frame);
	var i;
	for (i = 0; i < Sys.events.length; ++i)
		window[Sys.events[i]] = null;
	Host.Shutdown();
	document.body.style.cursor = 'auto';
	VID.mainwindow.style.display = 'none';
	if (COM.registered.value !== 0)
		document.getElementById('end2').style.display = 'inline';
	else
		document.getElementById('end1').style.display = 'inline';
	throw new Error;
};

// Writes text to window's console, debugging function, makes it harder to trace where the log is coming from
/*
Sys.Print = function(text)
{
	if (window.console != null)
		console.log(text);
};
*/

Sys.Error = function(text)
{
	if (Sys.frame != null)
		clearInterval(Sys.frame);
	var i;
	for (i = 0; i < Sys.events.length; ++i)
		window[Sys.events[i]] = null;
	if (Host.initialized === true)
		Host.Shutdown();
	document.body.style.cursor = 'auto';
	i = Con.text.length - 25;
	if (i < 0)
		i = 0;
	if (window.console != null)
	{
		for (; i < Con.text.length; ++i)
			console.log(Con.text[i].text);
	}
	alert(text);
	throw new Error(text);
};

Sys.FloatTime = function()
{
	return Date.now() * 0.001 - Sys.oldtime;
};

// Starts Program once window is loaded
window.onload = function()
{
	console.log('window.onload\n');
	if (Number.isNaN != null)
		Q.isNaN = Number.isNaN;
	else
		Q.isNaN = isNaN;

	var i;

	// stores the ?* portion of the URI
	var cmdline = decodeURIComponent(document.location.search);
	//console.log('cmdline = ' + cmdline + '\n');
	var location = document.location;
	//console.log('location = ' + location + '\n');
	//var argv = [location.href.substring(0, location.href.length - location.search.length)];
	var argv = [];
	//console.log('argv = ' + argv + '\n');

	// Fisrt Character in cmdline is actually "?"
	if (cmdline.charCodeAt(0) === 63)
	{
		console.log('?* portion of URI detected\n');
		var text = '';
		var quotes = false;
		var c;
		// 
		for (i = 1; i < cmdline.length; ++i)
		{
			c = cmdline.charCodeAt(i);
			// character is within the ASCII "!"-"~" range, continue onto next character
			if ((c < 32) || (c > 127))
				continue;
			// character is the double-quotes ("), toggle quotes value
			if (c === 34)
			{
				quotes = !quotes;
				continue;
			}
			// character is space ( ) while not within quotes
			if ((quotes === false) && (c === 32))
			{
				//console.log('argument stored, building new argument\n');
				if (text.length === 0)
					continue;
				argv[argv.length] = text;
				text = '';
				continue;
			}
			// add the letter to the temporary text variable
			text += cmdline.charAt(i);
			//console.log(text + '\n');
		}
		// after
		if (text.length !== 0)
			argv[argv.length] = text;
			//console.log('final argument, ' + argv[argv.length] + ', stored as ' + argv.length + '\n');
			//console.log('all arguments: ');
			//console.log(argv);
			//console.log('\n');
	}
	COM.InitArgv(argv);

	var elem = document.documentElement;
	//VID.width = (elem.clientWidth <= 320) ? 320 : elem.clientWidth;
	//VID.height = (elem.clientHeight <= 200) ? 200 : elem.clientHeight;
	VID.width = 320;
	VID.height = 200;

	Sys.scantokey = [];
	Sys.scantokey[8] = Key.k.backspace;
	Sys.scantokey[9] = Key.k.tab;
	Sys.scantokey[13] = Key.k.enter;
	Sys.scantokey[16] = Key.k.shift;
	Sys.scantokey[17] = Key.k.ctrl;
	Sys.scantokey[18] = Key.k.alt;
	Sys.scantokey[19] = Key.k.pause;
	Sys.scantokey[27] = Key.k.escape;
	Sys.scantokey[32] = Key.k.space;
	Sys.scantokey[33] = Sys.scantokey[105] = Key.k.pgup;
	Sys.scantokey[34] = Sys.scantokey[99] = Key.k.pgdn;
	Sys.scantokey[35] = Sys.scantokey[97] = Key.k.end;
	Sys.scantokey[36] = Sys.scantokey[103] = Key.k.home;
	Sys.scantokey[37] = Sys.scantokey[100] = Key.k.leftarrow;
	Sys.scantokey[38] = Sys.scantokey[104] = Key.k.uparrow;
	Sys.scantokey[39] = Sys.scantokey[102] = Key.k.rightarrow;
	Sys.scantokey[40] = Sys.scantokey[98] = Key.k.downarrow;
	Sys.scantokey[45] = Sys.scantokey[96] = Key.k.ins;
	Sys.scantokey[46] = Sys.scantokey[110] = Key.k.del;
	for (i = 48; i <= 57; ++i)
		Sys.scantokey[i] = i; // 0-9
	Sys.scantokey[59] = Sys.scantokey[186] = 59; // ;
	Sys.scantokey[61] = Sys.scantokey[187] = 61; // =
	for (i = 65; i <= 90; ++i)
		Sys.scantokey[i] = i + 32; // a-z
	Sys.scantokey[106] = 42; // *
	Sys.scantokey[107] = 43; // +
	Sys.scantokey[109] = Sys.scantokey[173] = Sys.scantokey[189] = 45; // -
	Sys.scantokey[111] = Sys.scantokey[191] = 47; // /
	for (i = 112; i <= 123; ++i)
		Sys.scantokey[i] = i - 112 + Key.k.f1; // f1-f12
	Sys.scantokey[188] = 44; // ,
	Sys.scantokey[190] = 46; // .
	Sys.scantokey[192] = 96; // `
	Sys.scantokey[219] = 91; // [
	Sys.scantokey[220] = 92; // backslash
	Sys.scantokey[221] = 93; // ]
	Sys.scantokey[222] = 39; // '

	Sys.oldtime = Date.now() * 0.001;

	Host.Init();

	for (i = 0; i < Sys.events.length; ++i)
		window[Sys.events[i]] = Sys[Sys.events[i]];

	Sys.frame = setInterval(Host.Frame, 1000.0 / 60.0);
};

Sys.onbeforeunload = function()
{
	return 'Are you sure you want to quit?';
};

Sys.oncontextmenu = function(e)
{
	e.preventDefault();
};

Sys.onfocus = function()
{
	var i;
	for (i = 0; i < 256; ++i)
	{
		Key.Event(i);
		Key.down[i] = false;
	}
};

Sys.onkeydown = function(e)
{
	var key = Sys.scantokey[e.keyCode];
	if (key == null)
		return;
	Key.Event(key, true);
	e.preventDefault();
};

Sys.onkeyup = function(e)
{
	var key = Sys.scantokey[e.keyCode];
	if (key == null)
		return;
	Key.Event(key);
	e.preventDefault();
};

Sys.onmousedown = function(e)
{
	var key;
	switch (e.which)
	{
	case 1:
		key = Key.k.mouse1;
		break;
	case 2:
		key = Key.k.mouse3;
		break;
	case 3:
		key = Key.k.mouse2;
		break;
	default:
		return;
	}
	Key.Event(key, true)
	e.preventDefault();
};

Sys.onmouseup = function(e)
{
	var key;
	switch (e.which)
	{
	case 1:
		key = Key.k.mouse1;
		break;
	case 2:
		key = Key.k.mouse3;
		break;
	case 3:
		key = Key.k.mouse2;
		break;
	default:
		return;
	}
	Key.Event(key)
	e.preventDefault();
};

Sys.onmousewheel = function(e)
{
	var key = e.wheelDeltaY > 0 ? Key.k.mwheelup : Key.k.mwheeldown;
	Key.Event(key, true);
	Key.Event(key);
	e.preventDefault();
};

Sys.onunload = function()
{
	Host.Shutdown();
};

Sys.onwheel = function(e)
{
	var key = e.deltaY < 0 ? Key.k.mwheelup : Key.k.mwheeldown;
	Key.Event(key, true);
	Key.Event(key);
	e.preventDefault();
};