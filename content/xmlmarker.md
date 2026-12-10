## XML Marker

```meta
url: /index.htm
title: XML Marker Free XML Editor and Json Editor - XML Marker
description: A fast and easy source-level XML and Json Editor, XML Marker uses a combination of syntax-highlighting editor, tree view, and table views to help you get a better insight to your XML code
keywords: XML,XML Editor,shareware, download, software, XML Format,free, freeware.Json
section: /index.htm
wrap: textile
logo: /marker2_logo.png
logo_style: left:690px;top:55px;
next: /quick_start.htm
next_label: Features
```

<div class="promo"><b>The Latest version is 2.2</b><ul><li>See what is <a href="xmlmarker2_whats_new.htm">new</a><br></li><li><a href="download.htm">Download</a> it</li></ul></div>

XML Marker is an XML and JSON Editor that uses a synchronized table-tree-and-text display to show you both the hierarchical and the tabular nature of your XML data.

It automatically produces a tabular display of any selected tag by collecting repeating attribute and tag names and then arranging them into columns. The result is a clutter-free and informative tabular display.

The implementation is very efficient in memory and CPU resources so you can quickly navigate through very large XML files – up to about 500 megabytes.

More features include table sorting, syntax-highlighting editor, automatic indentation/pretty-printing of existing code, drill down, as-you-type syntax checking, bookmarks, convert to spreadsheet, Branch Selector, non-collapsing editing and more.

XML Marker have full internationalization support with both Unicode/utf-8 and code page encoding.

<map name="ppppp"><area shape="RECT" alt="Tree View" coords="40,209,116,232" href="the_tree_view.htm"><area shape="RECT" alt="" coords="423,317,499,340" href="the_tree_selection_browser.htm"><area shape="RECT" alt="" coords="279,85,491,107" href="color-coded_text_range_highlighting.htm"></map><img alt="" src="intro2.gif" usemap="#ppppp" border="0">

## Quick start

```meta
url: /quick_start.htm
title: XML Marker Free XML Editor and Json Editor - Quick start
description: A fast and easy source-level XML and Json Editor, XML Marker uses a combination of syntax-highlighting editor, tree view, and table views to help you get a better insight to your XML code
keywords: XML,XML Editor,shareware, download, software, XML Format,free, freeware.Json
section: /index.htm
wrap: textile
logo: /marker2_logo.png
logo_style: left:690px;top:55px;
next: /the_tree_view.htm
next_label: The Tree View
```

<div class="promo"><b>The Latest version is 2.2</b><ul><li>See what is <a href="xmlmarker2_whats_new.htm">new</a><br></li><li><a href="download.htm">Download</a> it</li></ul></div>

**Quick start**  
To get started, load an existing XML files, or type your own.

**Some tips:**

-   Type new XML and see how the [error indicator](syntax_checking.htm) changes as you type.
-   Click on the [tree](the_tree_view.htm) to the left to quickly browse the hierarchical nature of your XML.
-   Click on the cells of the tables that use see how the text is highlighted.
-   Click anywhere in your text, and then click on the “locate in tree” <img alt="" src="locate_in_tree.gif"> button.
-   Click on the [indent](indentation.htm) button to layout your XML in a prettier way.

## The Tree View

```meta
url: /the_tree_view.htm
title: XML Marker Free XML Editor and Json Editor - The Tree View
description: A fast and easy source-level XML and Json Editor, XML Marker uses a combination of syntax-highlighting editor, tree view, and table views to help you get a better insight to your XML code
keywords: XML,XML Editor,shareware, download, software, XML Format,free, freeware.Json
section: /index.htm
wrap: textile
logo: /marker2_logo.png
logo_style: left:690px;top:55px;
next: /the_icons.htm
next_label: The Icons
```

<div class="promo"><b>The Latest version is 2.2</b><ul><li>See what is <a href="xmlmarker2_whats_new.htm">new</a><br></li><li><a href="download.htm">Download</a> it</li></ul></div>

**The tree view**  
XML Marker parses the text in the text editor according to the XML syntax rules. If the text is well-formed XML, and does not contain syntax errors, then XML Marker presents the resulting parse tree in the Tree View section of the display (the leftmost pane).

The Tree view has branches for each of the elements of the XML. Each branch is labeled after its XML element, and is decorated with an [appropriate icon](the_icons.htm) .

**Text Range Hightlighting**  
Selecting one of the tree branches highlights the corresponding XML element in the text editor. The highlighted text has a light blue background color surrounded with a thin dark line (More about text range highlighting in the [navigation](navigation.htm) section):

<img alt="" src="tree_view1.gif"> *Screenshot: The Tree view with highlighted text.*

**The tree view when errors are present.**  
If you load a document that contains syntax errors, then XML Marker will not be able to show the Tree View. The reason is that XML Marker failed parsing the document due do the syntax error.

However, if you already have a valid tree view and than, by modifying the text, you add a syntax error, then XML Marker will retain the existing tree so it is shill usable (including correct text range highlighting).

## The Icons

```meta
url: /the_icons.htm
title: XML Marker Free XML Editor and Json Editor - The Icons
description: A fast and easy source-level XML and Json Editor, XML Marker uses a combination of syntax-highlighting editor, tree view, and table views to help you get a better insight to your XML code
keywords: XML,XML Editor,shareware, download, software, XML Format,free, freeware.Json
section: /index.htm
logo: /marker2_logo.png
logo_style: left:690px;top:55px;
next: /the_tree_selection_browser.htm
next_label: The Tree Selection Browser
```

<div class="promo"><b>The Latest version is 2.2</b><ul><li>See what is <a href="xmlmarker2_whats_new.htm">new</a><br></li><li><a href="download.htm">Download</a> it</li></ul></div>

**The meaning of the different icons.**  
XML Marker uses different icons to represent the different parts of the XML document. The Icons are used in the Tree View and in the Tree Selection Browser. The icons are summarized in following table:  
  

<table border="0" cellspacing="0" cellpadding="0"><tbody><tr><td bgcolor="Navy"><a href="chm/toc.hhc"></a><table border="0" cellspacing="1" cellpadding="4"><tbody><tr><td bgcolor="Yellow"><b>Icon</b></td><td bgcolor="Yellow"><b>Meaning</b></td><td bgcolor="Yellow"><b>Example</b></td></tr><tr><td bgcolor="#E8E8FF"><img src="attrib_icon.gif" width="11" height="12" border="0" alt=""></td><td bgcolor="#E8E8FF">Attribute</td><td bgcolor="#E8E8FF"><font color="#800080">name</font><font color="#0000FF">=</font><font color="#FF0000">"value"</font></td></tr><tr><td bgcolor="#E8E8FF"><img src="empty_tag.gif" width="16" height="9" border="0" alt=""></td><td bgcolor="#E8E8FF">empty tag</td><td bgcolor="#E8E8FF"><font color="#0000ff">&lt;<strong><font color="#000066">empty_tag</font></strong>/&gt;</font></td></tr><tr><td bgcolor="#E8E8FF"><img src="text_icon.gif" width="16" height="10" border="0" alt=""></td><td bgcolor="#E8E8FF">A tag containing only character data (untagged text).</td><td bgcolor="#E8E8FF"><font color="#0000ff">&lt;<strong><font color="#000066">name</font></strong>&gt;<font color="#000000">john</font>&lt;/</font><font color="#0000ff"><font color="#000066"><strong>name</strong></font>&gt;<br>&lt;<strong><font color="#000066">name</font></strong>&gt;&lt;/<strong><font color="#000066">name</font></strong>&gt;</font></td></tr><tr><td bgcolor="#E8E8FF"><img src="single_attrib_tag.gif" width="19" height="16" border="0" alt=""></td><td bgcolor="#E8E8FF">A tag containing exactly one attribute and no content.</td><td bgcolor="#E8E8FF"><font color="#0000ff">&lt;</font><strong><font color="#000066">person</font></strong> <font color="#9900cc">name</font><font color="#0000ff">=</font><font color="#ff0000">"john smith"</font><font color="#0000ff">/&gt;</font><br><font color="#0000ff">&lt;</font><strong><font color="#000066">person</font></strong> <font color="#9900cc">name</font><font color="#0000ff">=</font><font color="#ff0000">"john smith"</font><font color="#0000ff">&gt;&lt;</font><strong><font color="#000066">person</font></strong><font color="#0000ff">&gt;</font></td></tr><tr><td bgcolor="#E8E8FF"><img height="14" alt="" src="attibs_icons.gif" width="19" border="0"></td><td bgcolor="#E8E8FF">A tag containing more then one attribute and no content.</td><td bgcolor="#E8E8FF"><font color="#0000cc">&lt;</font><strong><font color="#000066">person</font></strong>&nbsp;<font color="#990099">first_name</font><font color="#0000cc">=</font><font color="#ff0000">"john"</font>&nbsp;<font color="#990099">last_name</font><font color="#0000cc">=</font><font color="#ff0000">"smith"</font><font color="#0000cc">/&gt;</font></td></tr><tr><td bgcolor="#E8E8FF"><img height="14" alt="" src="text_and_attrib.gif" width="16" border="0"></td><td bgcolor="#E8E8FF">A tag that has character data and at least one attribute.</td><td bgcolor="#E8E8FF"><p><font color="#0000cc">&lt;<strong><font color="#000066">tag</font></strong> <font color="#9900cc">name</font> =<font color="#ff0000">"value"</font>&gt;<font color="#000000">some character data</font>&lt;/<strong><font color="#000066">tag</font></strong>&gt;</font></p></td></tr><tr><td bgcolor="#E8E8FF"><img height="13" alt="" src="tag_with_tags.gif" width="17" border="0"></td><td bgcolor="#E8E8FF">A tag that has at least one subtag. Optionally, it may contain character data and attributes.</td><td bgcolor="#E8E8FF"><font color="#0000cc">&lt;<font color="#000066"><strong>tag</strong></font> <font color="#9900cc">name</font>=<font color="#ff0000">"value"</font>&gt;&lt;<strong><font color="#000066">tabtag</font></strong>/&gt;&lt;/<strong><font color="#000066">tag</font></strong>&gt;</font></td></tr><tr><td bgcolor="#E8E8FF"><img height="17" alt="" src="text_segment_icon.gif" width="13" border="0"></td><td bgcolor="#E8E8FF">The character data (untagged text) contained in a tag</td><td bgcolor="#E8E8FF"><font color="#0000ff">&lt;<strong><font color="#000066">tag</font></strong>&gt;<font color="#000000">This is character data</font>&lt;/<strong><font color="#000066">tag</font></strong>&gt;</font></td></tr><tr><td bgcolor="#E8E8FF"><img height="16" alt="" src="dtd_elemnt.gif" width="15" border="0"></td><td bgcolor="#E8E8FF">Any DTD element</td><td bgcolor="#E8E8FF"><font color="#0000ff">&lt;!<strong><font color="#000066">ELEMENT</font></strong> name <font color="#cc00cc">(#PCDATA)</font> &gt;<br></font></td></tr><tr><td bgcolor="#E8E8FF"><img height="16" alt="" src="conditional_block_icon.gif" width="17" border="0"></td><td bgcolor="#E8E8FF">DTD conditonal block</td><td bgcolor="#E8E8FF"><font color="#0000ff">&lt;![%<strong><font color="#000066">should_include_block</font></strong>;[<font color="#9900cc">%block_ref;</font>&lt;]]&gt;</font></td></tr><tr><td bgcolor="#E8E8FF"><img height="14" alt="" src="doctype_icon.gif" width="17" border="0"></td><td bgcolor="#E8E8FF">"DOCTYPE" part or the root of a DTD.</td><td bgcolor="#E8E8FF"><font color="#0000ff">&lt;!<strong><font color="#000066">DOCTYPE</font></strong> <font color="#9900ff">root_tag</font> <font color="#9900ff">SYSTEM</font> <font color="#ff0000">"dtd_location.dtd"</font>&gt;<br></font></td></tr></tbody></table></td></tr></tbody></table>

*Table: the diffrent icons used in the tree view.*

## The Tree Selection Browser

```meta
url: /the_tree_selection_browser.htm
title: XML Marker Free XML Editor and Json Editor - The Tree Selection Browser
description: A fast and easy source-level XML and Json Editor, XML Marker uses a combination of syntax-highlighting editor, tree view, and table views to help you get a better insight to your XML code
keywords: XML,XML Editor,shareware, download, software, XML Format,free, freeware.Json
section: /index.htm
wrap: textile
logo: /marker2_logo.png
logo_style: left:690px;top:55px;
next: /the_subtags_table.htm
next_label: The subtags table
```

<div class="promo"><b>The Latest version is 2.2</b><ul><li>See what is <a href="xmlmarker2_whats_new.htm">new</a><br></li><li><a href="download.htm">Download</a> it</li></ul></div>

**The Tree Selection Browser**  
When you select an element in the tree view, XML Marker collects all the information contained in the corresponding XML element and presents it in the Tree Selection Browser (the right bottom pane). This scrollable window contains several text and graphic elements that are used to display this information:

-   Title – usually the same as the one in the tree
-   Attribute table – has information about the attributes contained in the selected tag.
-   [Subtags table](the_subtags_table.htm) – has information about the tags contained in the selected tag.
-   And more – see below.

The following screenshot shows a typical Tree Selection Browser display:

<img alt="" src="tree_selection_browser.gif">  
*The Tree Selection Browser*

**Attribute table.**  
If the selected XML tag has one or more attributes, then XML Marker summaries this information in an attribute table.

The attribute table has one row for each attribute. It has two columns: one for attribute names, and one for attribute values. The number of attributes is displayed just before the table. See the previous screenshot for an example.

**Character data**  
If you select a character data (text) branch, then XML Marker will display the value using a text viewer. The viewer wraps the text, and does not display the spaces at the beginning of lines:

<img alt="" src="chardata.gif">  
*Screenshot: handling character data.*

**Vertical scrolling**  
You can scroll the Tree Selection Browser up and down. If this hides a top portion of a table, then the first line of the table will be frozen at the top of the view. This is done so that the column names are always visible.

**Horizontal scrolling.**  
If a table has more columns then can be shown, then XML Marker adds a horizontal scrollbar to the bottom of the table. This scrollbar affects only it’s own table, and scrolling does not affect the first column.

**The selected cell.**  
Clicking on any cell in any table in the Tree Selection Browser will highlight it with yellow color. You can select different cells using the mouse or by using the arrow keys. There can only be one selected cell across the Tree Selection Browser you can move it from one table to another using the arrow keys.

**Minimizing unused columns**  
For some XML files, the [subtags table](the_subtags_table.htm) may contain many columns that seem empty at the visible rows of the table. You can minimize these columns by right clicking inside the table and selecting one of the options under the “minimize empty columns” section of the drop-down menu:

-   For this row: minimizes all the columns that have empty cells in the selected cell row;
-   For this row – add: same as above, but does not minimize column – in only restore columns that are now empty for this row.
-   For visible rows – minimizes all the columns that have empty cells in the visible rows of the table.
-   Minimize all : minimizes all the columns except the first on;
-   Restore all: restores all the minimize columns.

All minimization and restorations are animated. Arrow cell navigation skips minimized columns.

## The subtags table

```meta
url: /the_subtags_table.htm
title: XML Marker Free XML Editor and Json Editor - The subtags table
description: A fast and easy source-level XML and Json Editor, XML Marker uses a combination of syntax-highlighting editor, tree view, and table views to help you get a better insight to your XML code
keywords: XML,XML Editor,shareware, download, software, XML Format,free, freeware.Json
section: /index.htm
logo: /marker2_logo.png
logo_style: left:690px;top:55px;
next: /multiple_occurrences.htm
next_label: Multiple occurrences.
```

<div class="promo"><b>The Latest version is 2.2</b><ul><li>See what is <a href="xmlmarker2_whats_new.htm">new</a><br></li><li><a href="download.htm">Download</a> it</li></ul></div>

**About tags, subtags and sub-subtags.**  
We are about to use these (somewhat confusing) terms to refer to the different XML parts that are shown when you select a tag in the Tree View:

-   **Tag:** Refers to the selected tag.
-   **Subtags:** refers to all the tags directly contained in the tag (also called "child elements " in the w3 XML specification)
-   **Sub-subtags:** Refers to all the tags directly contained in the subtags (you can think of them as grandchild elements)

For example, see the following XML:  
  

<table width="500" cellspacing="1" cellpadding="3" bgcolor="#000080"><tbody><tr><td bgcolor="#E8E8FF"><font color="#0000ff">&lt;<strong><font color="#000066">tag</font></strong>&gt;<br>&nbsp;&nbsp;&nbsp; &lt;<strong><font color="#000066">subtag1</font></strong> &gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; &lt;<strong><font color="#000066">sub-subtag1</font></strong>&gt;&lt;/<strong><font color="#000066">sub-subtag1</font></strong> &gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; &lt;<strong><font color="#000066">sub-subtag2</font></strong>&gt;&lt;/<strong><font color="#000066">sub-subtag2</font></strong> &gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; &lt;<strong><font color="#000066">sub-subtag3</font></strong>&gt;&lt;/<strong><font color="#000066">sub-subtag3</font></strong> &gt;<br>&nbsp;&nbsp;&nbsp; &lt;/<strong><font color="#000066">subtag1</font></strong> &gt;<br>&nbsp;&nbsp;&nbsp; &lt;<strong><font color="#000066">subtag2</font></strong> &gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; &lt;<strong><font color="#000066">sub-subtag4</font></strong>&gt;&lt;/<strong><font color="#000066">sub-subtag4</font></strong> &gt;<br>&nbsp;&nbsp;&nbsp; &lt;/<strong><font color="#000066">subtag2</font></strong> &gt;<br>&lt;/<strong><font color="#000066">tag</font></strong>&gt;</font></td></tr></tbody></table>

  
  
  
**Subtags table**  
If the selected XML tag has one or more subtags, then XML Marker summaries this information in a subtags table.  
  
The table has one row for each subtag or character data section. The name of the subtag is presented in the first column, together with an appropriate icon.  
  
Common attributes and sub-subtags are collected and shown in additional columns:  
  
<img src="table_views.gif" width="539" height="464" border="0" alt="">  
*Screenshot: A Subtags Table.*  
  
  
**More about the subtags table.**  
XML Marker collects all the information that is contained the subtags and present it in a subtags table. This means three things:

-   Character data ("text" in short)
-   Attributes.
-   sub-subtags.

Different columns are used for these types. These columns always appear in the following order:

-   First column - subtag name.
-   Next: character data of the subtag.
-   Next: attributes of the subtag.
-   Last: sub-subtags.

The following screenshot demonstrate this:  
  
<img src="subtags.gif" width="539" height="464" border="0" alt="">  
*Screenshot: the diffrent columns of the subtag table.*  
  
**About the sub-subtags columns**  
XML marker titles the sub-subtags columns by name, and decorates this title using an appropriate icon (see the icon table). In most cases, all the sub-subtag in the same column tends to have similar nature, so their appropriate icon is the same. Otherwise XML Maker uses first-occurring sub-subtag for icon selection.  
  
**The content of sub-subtags cells.**  
The content depends on the nature of the sub-subtag. These are two special cases, summarized in the following table:  
  

<table border="0" cellspacing="0" cellpadding="0"><tbody><tr><td bgcolor="Navy"><table border="0" cellspacing="1" cellpadding="4"><tbody><tr><td bgcolor="Yellow"><b>The sub-subtag structure</b></td><td bgcolor="Yellow"><b>Cell content</b></td><td bgcolor="Yellow"><b>XML Example</b></td><td bgcolor="Yellow"><b>example's cell content</b></td></tr><tr><td bgcolor="#E8E8FF">Contains only character data (untagged text).</td><td bgcolor="#E8E8FF">The chararcter data.</td><td bgcolor="#E8E8FF"><nobr><font color="#0000ff">&lt;<strong><font color="#000066">person1</font></strong>&gt;<font color="#000000">person1</font>&lt;/</font><font color="#0000ff"><font color="#000066"> <strong>name</strong></font>&gt;</font></nobr></td><td bgcolor="#E8E8FF">john</td></tr><tr><td bgcolor="#E8E8FF">Contains exactly one attribute and no content.</td><td bgcolor="#E8E8FF">The value of the attribute (The attribute name is not shown)</td><td bgcolor="#E8E8FF"><nobr><font color="#0000ff">&lt;</font><strong><font color="#000066">person2</font> </strong><font color="#9900cc">name</font><font color="#0000ff">=</font><font color="#ff0000">"john smith"</font><font color="#0000ff">/&gt;</font></nobr></td><td bgcolor="#E8E8FF">john smith</td></tr></tbody></table></td></tr></tbody></table>

  
  
All the other types show the sub-subtag name together with the [appropriate icon](the_icons.htm). The following screenshot demonstrate this. It also demonstrates the examples from the above table:  
  
<img src="subsubtags.gif" width="539" height="464" border="0" alt="">  
*screenshot: the diffrent subtags.*

## Multiple occurrences.

```meta
url: /multiple_occurrences.htm
title: XML Marker Free XML Editor and Json Editor - Multiple occurrences.
description: A fast and easy source-level XML and Json Editor, XML Marker uses a combination of syntax-highlighting editor, tree view, and table views to help you get a better insight to your XML code
keywords: XML,XML Editor,shareware, download, software, XML Format,free, freeware.Json
section: /index.htm
logo: /marker2_logo.png
logo_style: left:690px;top:55px;
next: /unique_attributes_and_subtags.htm
next_label: Unique attributes and subtags.
```

<div class="promo"><b>The Latest version is 2.2</b><ul><li>See what is <a href="xmlmarker2_whats_new.htm">new</a><br></li><li><a href="download.htm">Download</a> it</li></ul></div>

**Sub-subtags with multiple occurrences.**  
If a subtag contains more then one tag with the same name, then XML Marker shows the tag name and the number of occurrences. In the following screenshot, look for **person1 (2 occurrences)**:  
  
<img src="multi_occur.gif" width="539" height="464" border="0" alt="">  
*Screenshot: mutiply ocuurances*  
  
  
**Multiply occurrences text range highlighting.**  
Clicking the above multiply occurrences cell, will [highlight](color-coded_text_range_highlighting.htm) the text.

## Unique attributes and subtags.

```meta
url: /unique_attributes_and_subtags.htm
title: XML Marker Free XML Editor and Json Editor - Unique attributes and subtags.
description: A fast and easy source-level XML and Json Editor, XML Marker uses a combination of syntax-highlighting editor, tree view, and table views to help you get a better insight to your XML code
keywords: XML,XML Editor,shareware, download, software, XML Format,free, freeware.Json
section: /index.htm
logo: /marker2_logo.png
logo_style: left:690px;top:55px;
next: /syntax_checking.htm
next_label: Syntax checking
```

<div class="promo"><b>The Latest version is 2.2</b><ul><li>See what is <a href="xmlmarker2_whats_new.htm">new</a><br></li><li><a href="download.htm">Download</a> it</li></ul></div>

**Unique attributes columns.**  
Some XML texts have subtags with unique attribute names - the attribute name appear only in one of the subtags. XML Marker must create a separate column for each of these attributes. Each column has only one non-blank cell.  
  
This may lead to creating of too many attribute columns, which may leads to a confusing display. The following screenshot shows such a case:  
  
<img src="unique.gif" width="539" height="464" border="0" alt="">  
*Screenshot: too many columns.*  
  
Judging by the above example, this is not such a big problem, but some XML files can produce hundreds of these single-occupancy columns.  
  
**The solution - the unique attributes column.**  
To solve this problem, XML Marker consolidates such columns by replacing them with a special column titled "Unique Attributes".  
  
This column cells contain the unique attributes of the corresponding subtags. If a subtag has exactly one unique attribute, then it's cell reads: attribute\_name="attribute\_value". If there is more then one, then the text is the number of unique attributes. The following screenshot is the same as the above, with this feature on:  
  
<img src="unique2.gif" width="539" height="464" border="0" alt="">  
*Screenshot: the "unique attributes" feature reduces the number of columns*  
  
**Unique subtags**  
Unique subtags works the same as unique attributes, except that the name of the columns is "Unique subtags". If the subtag has more then one occurrence then the corresponding cell will show the number of occurrences. If there is more then one unique subtag, then the corresponding cell will show the number of unique subtags, and the total number of occurrences, if different.  
  
  
**Turning on the unique consolidation feature**  
To turn on this feature, go to the options menu and select "unique consolidation". This will show a dialog that will let you allow this feature if it saves more then a set number of columns. Note that this number works separately for unique attributes and unique subtags. The default value is 2.

## Syntax checking

```meta
url: /syntax_checking.htm
title: XML Marker Free XML Editor and Json Editor - Syntax checking
description: A fast and easy source-level XML and Json Editor, XML Marker uses a combination of syntax-highlighting editor, tree view, and table views to help you get a better insight to your XML code
keywords: XML,XML Editor,shareware, download, software, XML Format,free, freeware.Json
section: /index.htm
logo: /marker2_logo.png
logo_style: left:690px;top:55px;
next: /tools_to_modify_xml.htm
next_label: Tools to modify xml.
```

<div class="promo"><b>The Latest version is 2.2</b><ul><li>See what is <a href="xmlmarker2_whats_new.htm">new</a><br></li><li><a href="download.htm">Download</a> it</li></ul></div>

**As you type syntax check.**  
XML Marker constantly monitors your XML code for any syntax errors (It does not yet validate against DTD). When it finds an error, it highlights the exact location and nature of the error using an arrow-like red mark <img height="9" alt="" src="red_arrow.gif" width="16" border="0">:  
  
<img src="animate_syntax.gif" width="540" height="464" border="0" alt="">  
*Animated Screenshot: the error indicator*  
  
  
**"Error details" table**  
XML Marker also presents a small table containing information that related to the syntax error. Clicking on some cells in the table highlights the corresponding sections of the XML text so you can quickly understand the nature of the error.  
  
In the following screenshot, the "Location" section of the syntax error is highlighted.  
  
<img height="492" alt="" src="sytax2.gif" width="540" border="0">  
*Screenshot: the error details table.*  
  
  
**More then one error (warnings)**  
Some errors, like in the above example, prevent XML Marker from further examining the code. Others, such as mismatching start and end tags, are easier to recover from and to continue parsing. XML Marker labels them as "warnings" and highlight them using a yellow arrow <img height="9" alt="" src="yellow_arrow.gif" width="16" border="0">, rather then red.  
  
**The error tree.**  
XML Marker collects all the errors and warnings and depicts them in a tree structure. The tree is accessible by selection the ".. error(s),.. warning(s)" tab at the left pane.  
  
When selecting the root element of the error tree, XML Marker shows a table summarizing the error details of all the errors of the tree. Selecting a cell in this table will highlight the corresponding text in the XML:  
  
<img height="492" alt="" src="sytax4.gif" width="539" border="0">  
*Screenshot: the error tree.*  
  
  
**When there are no arrows and no warnings.**  
The error tree still shows, but when selecting it, the tree selection pane will show "this document has no warnings and no errors":  
  
<img height="492" alt="" src="sytax5.gif" width="539" border="0">  
*Screenshot: no warnings and no errors.*

## Tools to modify xml.

```meta
url: /tools_to_modify_xml.htm
title: XML Marker Free XML Editor and Json Editor - Tools to modify xml.
description: A fast and easy source-level XML and Json Editor, XML Marker uses a combination of syntax-highlighting editor, tree view, and table views to help you get a better insight to your XML code
keywords: XML,XML Editor,shareware, download, software, XML Format,free, freeware.Json
section: /index.htm
wrap: textile
logo: /marker2_logo.png
logo_style: left:690px;top:55px;
next: /color-coded_text_range_highlighting.htm
next_label: Color-coded text range highlighting
```

<div class="promo"><b>The Latest version is 2.2</b><ul><li>See what is <a href="xmlmarker2_whats_new.htm">new</a><br></li><li><a href="download.htm">Download</a> it</li></ul></div>

**Use the table views**  
You can use the table view to modify attributes names, attribute values, and character data. To do this, click on an entry on the table view and type the new value. You can also edit by right clicking and selecting “Edit using editor”.

**Limitations:** – Fixed in version 2.

-   You can’t yet change tag names using the table view.
-   XML Marker does not validate the data that is entered using the table views – it just fixes the parse tree and the text. To force validation, modify the text using the text editor – just type a space anywhere.

**Using the text wizards.**  
XML marker has special text wizards to help you easily add new tags and attributes, markup existing text, or commenting out existing text. These dialog are accessible by right clicking in the text editor, and selecting the appropriate task.

For example, the following screenshot shows the “Insert Attribute dialog”.

<img alt="" src="insert_attribute.gif">  
*Screenshot: The insert attribute dialog.*

**Select text using the tree and table views.**  
To select an XML section, right click the appropriate entry in the tree or table and select “Editor Select”. XML Marker will select the corresponding text in the editor so you can further edit the text by using the text wizards, or the standard text editor operations such as cut and paste.

## Color-coded text range highlighting

```meta
url: /color-coded_text_range_highlighting.htm
title: XML Marker Free XML Editor and Json Editor - Color-coded text range highlighting
description: A fast and easy source-level XML and Json Editor, XML Marker uses a combination of syntax-highlighting editor, tree view, and table views to help you get a better insight to your XML code
keywords: XML,XML Editor,shareware, download, software, XML Format,free, freeware.Json
section: /index.htm
logo: /marker2_logo.png
logo_style: left:690px;top:55px;
next: /navigation.htm
next_label: Navigation
```

<div class="promo"><b>The Latest version is 2.2</b><ul><li>See what is <a href="xmlmarker2_whats_new.htm">new</a><br></li><li><a href="download.htm">Download</a> it</li></ul></div>

**Color-coded text range highlighting**  
Clicking an element in the tree will highlight its XML section using a light blue background color surrounded with a dark blue line. Likewise, clicking a cell in the table view, will highlight the selection in a light yellow color (also surrounded with dark line).  
  
Both selections are visible at the same time. If the table view cell is a [multiple occurrences](multiple_occurrences.htm) cell, then the all occurrences are highlighted separately in the text. The following screenshot shows such multiple occurrences highlighting:  
  
<img src="animate_range.gif" width="540" height="464" border="0" alt="">  
*Screenshot: Color-coded text range highlighting*

## Navigation

```meta
url: /navigation.htm
title: XML Marker Free XML Editor and Json Editor - Navigation
description: A fast and easy source-level XML and Json Editor, XML Marker uses a combination of syntax-highlighting editor, tree view, and table views to help you get a better insight to your XML code
keywords: XML,XML Editor,shareware, download, software, XML Format,free, freeware.Json
section: /index.htm
logo: /marker2_logo.png
logo_style: left:690px;top:55px;
next: /indentation.htm
next_label: Indentation
```

<div class="promo"><b>The Latest version is 2.2</b><ul><li>See what is <a href="xmlmarker2_whats_new.htm">new</a><br></li><li><a href="download.htm">Download</a> it</li></ul></div>

**Navigation using the Tree View**  
XML Marker let you navigate your xml text using the tree view. Just click the appropriate tree branch.  
  
**Navigate using the icons in the table views.**  
Some entries in the table view have a small underline. This indicates that you can click the icon. The tree View will select the appropriate branch - see the following animated screenshot for an example.  
  
**Using the locate in tree function.**  
Pressing the "locate in tree" icon <img src="locate_in_tree.gif" width="15" height="14" border="0" alt=""> will cause the Tree View to select the closest branch to either the caret (if the editor has the input focus) or the selected cell (if a table View has the input focus). After that the tree view gets the input focus.  
  
  
<img src="animate_locate.gif" width="540" height="464" border="0" alt="">  
*Animated screenshot: the locate function*  
  
**Using the drill feature.**  
XML Marker maintains a special attribute called the drill location. The drill location is a small green triangle <img src="drill_down_pos.gif" width="11" height="6" border="0" alt="">, located in the text editor, which is used together with the drill up & down feature. This drill position is constantly updated when you select items in the Tree View and the Table Views.  
  
When clicking the drill up button <img src="drill_up.gif" width="19" height="12" border="0" alt="">, XML Marker causes the tree selection to move to its parent. In the same time, the table views select the cell with the corresponding XML section that contains the drill location.  
  
Similarly, when clicking drill down button <img src="drill_down.gif" width="19" height="12" border="0" alt="">, the tree selection moves to one of its children. It selects the child that is closest to the drill pos. As in the drill up case, the table views select the cell with the corresponding XML section that contains the drill location.  
  
This is useful for viewing a specific xml element in the context of several table views that belongs to different hierarchal locations. For example, viewing an "order amount" in a "single item" table and in a "all items" table- see the following two screenshots.  
  
**Screenshot - before drill up.**  
In the following screenshot, taken before a drill up operation, the "amount" cell is selected in the table view. The table view itself, shows a "single item" table.  
  
<img src="single_order.gif" width="539" height="464" border="0" alt="">  
*Screenshot: before drill up.*  
  
  
**Screenshot - after drill up.**  
In the following screenshot, taken after a drill up operation, the "amount" cell is still selected in the table view. But the table shows an "all items" table, and the tree selection moved to its parent.  
  
<img src="multi_order.gif" width="539" height="464" border="0" alt="">  
*Screenshot: after drill up.*

## Indentation

```meta
url: /indentation.htm
title: XML Marker Free XML Editor and Json Editor - Indentation
description: A fast and easy source-level XML and Json Editor, XML Marker uses a combination of syntax-highlighting editor, tree view, and table views to help you get a better insight to your XML code
keywords: XML,XML Editor,shareware, download, software, XML Format,free, freeware.Json
section: /index.htm
logo: /marker2_logo.png
logo_style: left:690px;top:55px;
next: /the_table_selection_browser.htm
next_label: The Table Selection Browser
```

<div class="promo"><b>The Latest version is 2.2</b><ul><li>See what is <a href="xmlmarker2_whats_new.htm">new</a><br></li><li><a href="download.htm">Download</a> it</li></ul></div>

**Indentation**  
The indentation function inserts (and removes) spaces and new line characters to make your XML code appear better and more readable. This function relays on the hierarchal nature of your xml.  
  
**Indentation options**  
There are several indentation options that you can choose from, all are accessible from the "Indent Options" located at the options menu:

-   Indent size: the number of spaces added at the beginning of new indent block
-   Maximum number of attributes in tag line: if the number of attributes in a specific xml tag exceeds this number, then XML Marker will create a new line for of the tag attributes. Otherwise, it puts them all in one long line
-   Remove comments: checking this option will remove all comments from your XML code.

**Using the indent feature**  
To use this feature press Ctrl+I. You can also select "Indent" from the edit dialog, or click on in indent icon <img src="indent_icon.gif" width="15" height="14" border="0" alt=""> , located in the toolbar .  
  
  
**Screenshot**  
The following screenshot shows the indent options dialog:  
  
<img src="indent_options.gif" width="260" height="179" border="0" alt="">  
*Screenshot: the indent options dialog*

## The Table Selection Browser

```meta
url: /the_table_selection_browser.htm
title: XML Marker Free XML Editor and Json Editor - The Table Selection Browser
description: A fast and easy source-level XML and Json Editor, XML Marker uses a combination of syntax-highlighting editor, tree view, and table views to help you get a better insight to your XML code
keywords: XML,XML Editor,shareware, download, software, XML Format,free, freeware.Json
section: /index.htm
logo: /marker2_logo.png
logo_style: left:690px;top:55px;
next: /dtd_support.htm
next_label: DTD support
```

<div class="promo"><b>The Latest version is 2.2</b><ul><li>See what is <a href="xmlmarker2_whats_new.htm">new</a><br></li><li><a href="download.htm">Download</a> it</li></ul></div>

**The Table Selection Browser**  
This is an optional window - you can turn in on or off from the view menu. This window gives you more information about the selected cell in the Tree View Browser. If the selected cell contains text only, then this browser will use its entire window to show the ext, so you can easily read it:  
  
<img src="table_selections_browser.gif" width="539" height="465" border="0" alt="">  
*Screenshot: The selected text is expanded.*  
  
**If the selected cell contains more then text.**  
If the selected cell contains more then text, for example, an XML tag, then the Table Selection Browser will create the appropriate table views. For example, in the following screenshot the selected cell is a unique attribute cell:  
  
<img src="unique_selection.gif" width="539" height="465" border="0" alt="">  
*Screenshot: Unique attribute cell is expanded.*

## DTD support

```meta
url: /dtd_support.htm
title: XML Marker Free XML Editor and Json Editor - DTD support
description: A fast and easy source-level XML and Json Editor, XML Marker uses a combination of syntax-highlighting editor, tree view, and table views to help you get a better insight to your XML code
keywords: XML,XML Editor,shareware, download, software, XML Format,free, freeware.Json
section: /index.htm
logo: /marker2_logo.png
logo_style: left:690px;top:55px;
next: /limitations_-_please_read.htm
next_label: Limitations - please read.
```

<div class="promo"><b>The Latest version is 2.2</b><ul><li>See what is <a href="xmlmarker2_whats_new.htm">new</a><br></li><li><a href="download.htm">Download</a> it</li></ul></div>

**DTD support**  
The current version of XML Maker offers a limited DTD and schema support. It allows you to browse the physical layout of DTD and schema, but does yet validate against them, or offers help building DTD-conformant files.  
  
However, XML Marker can still help you get a bird's eye view of the physical layout of DTD files. XML Marker collects all the DTD elements, and presents them in the Tree View and the Tree Selection Browser. It breaks each element to three parts :

-   The element type (ELEMENT,ATTLIST,ENTITY etc),
-   The element name (the first text that immediately follows the element type
-   The element value (the rest of the text)

**Entities and confitional blocks**  
For entities, XML Marker also displays the public value and system value, if present. For DTD conditional blocks, XML marker displays the block condition, and all the child elements. It renders the child elements in a tree form.  
  
**DOCTYPE section**  
For DOCTYPE section (part of an XML file), XML Marker shows the root element name, the public external DTD, the system external DTD, and all the child elements.  
  
**Parse this document as DTD**  
XML and DTD files have different syntaxes. XML Marker supports both, and decides which syntax to use according to the file name extension. It the extension is "dtd", "ent", or "mod", then XML Marker uses the DTD syntax, otherwise it uses the XML syntax.  
  
You can alternate between the two syntaxes for the document that you are editing by using the "Parse this document as DTD" from the options menu.

## Limitations - please read.

```meta
url: /limitations_-_please_read.htm
title: XML Marker Free XML Editor and Json Editor - Limitations - please read.
description: A fast and easy source-level XML and Json Editor, XML Marker uses a combination of syntax-highlighting editor, tree view, and table views to help you get a better insight to your XML code
keywords: XML,XML Editor,shareware, download, software, XML Format,free, freeware.Json
section: /index.htm
wrap: textile
logo: /marker2_logo.png
logo_style: left:690px;top:55px;
next: /use_cases.htm
next_label: Use Cases
```

<div class="promo"><b>The Latest version is 2.2</b><ul><li>See what is <a href="xmlmarker2_whats_new.htm">new</a><br></li><li><a href="download.htm">Download</a> it</li></ul></div>

XML Marker is very good at what it does, which is source-level XML editing, but it has some important limitations:

-   No printing.
-   Limited [DTD functionality.](DTD_support.htm)
-   No [validation](Tools_to_modify_xml.htm) of the text that is entered using the table views.
-   Does not directly support all the technologies that are build on top of xml – it simply provides generic XML and DTD functionality.
-   No Unicode. That means that you cant use XML marker to read or write XML files that contains non-ascii text. – fixed in [version 2.0](xmlmarker2_whats_new.htm)

We are planning to address these limitations the next versions.

## Use Cases

```meta
url: /use_cases.htm
title: XML Marker Free XML Editor and Json Editor - Use Cases
description: A fast and easy source-level XML and Json Editor, XML Marker uses a combination of syntax-highlighting editor, tree view, and table views to help you get a better insight to your XML code
keywords: XML,XML Editor,shareware, download, software, XML Format,free, freeware.Json
section: /index.htm
wrap: textile
logo: /marker2_logo.png
logo_style: left:690px;top:55px;
next: /xmlmarker2_whats_new.htm
next_label: Version 2.0 change log
```

<div class="promo"><b>The Latest version is 2.2</b><ul><li>See what is <a href="xmlmarker2_whats_new.htm">new</a><br></li><li><a href="download.htm">Download</a> it</li></ul></div>

**XML Marker as an XML Log File viewer.**  
Use XML marker together with XML log files as a debugging tool to your computer programs.

XML log files are easy to create and can capture in detail complicated internal data structures. Using a few lines of code, you can dump events together with their associated data structures to an XML log file, and then inspect them offline using XML Marker.

As simple as it sounds, this advice can save you countless hours of debugging. The current release of XML Marker can inspect more then one root XML tag so you can inspect XML log files that have constant appends.

## Version 2.0 change log

```meta
url: /xmlmarker2_whats_new.htm
title: XML Marker Free XML Editor and Json Editor - Version 2.0 change log
description: A fast and easy source-level XML and Json Editor, XML Marker uses a combination of syntax-highlighting editor, tree view, and table views to help you get a better insight to your XML code
keywords: XML,XML Editor,shareware, download, software, XML Format,free, freeware.Json
section: /index.htm
wrap: textile
logo: /marker2_logo.png
logo_style: left:690px;top:55px;
next: /download.htm
next_label: download
```

**February 28, 2013: Version 2.2**  
Maintenance version with the following changes:

1.  Able to read and write documents in code page encoding. The document encoding is auto detected and you can manually set it using options/character encoding.
2.  Go to line dialog: Ctrl+g
3.  Bug fix: indent function deletes comments on certain cases
4.  Stability bug fixes

**February 8, 2012: Version 2.1**  
Maintenance version with the following bug fixes:

1.  Fixed: Crash when pasting large text.
2.  Fixed: Crash when typing in the tree pane.
3.  Fixed: Crash when loading XML files with deep nesting.
4.  Fixed: Permission denied message when entering license key
5.  Fixed: When sorting a grid column, numbers that starts with 9 are sorted as strings
6.  When sorting a grid column, empty cells will always show up last.
7.  Fixed duplicate error message after ‘end of file before file close’
8.  Fixed: Partially shown dialog box on certain windows themes.
9.  Fixed: Errors that labeled as warnings
10.  When opening a document that has a syntax error, the error mark will now always be visible.
11.  Fixed confusing behavior when hovering over the error mark

**August 19,2011: XML Marker 2.0 is here!**  
After much delay, XML Marker version 2.0 is finally here! This page is a very concise description of the new features and is a supplement to the rest of the version 1 documentation in this manual. More documentation should follow soon.  
  
  
To get started with the new features follow these steps:

1.  [Download](download.htm) and Install it.
2.  Try to open a Unicode xml file
3.  Set bookmarks in text, tree and table views. Use CTRL+F2 to set a new bookmark, and F2 to cycle.
4.  Select an element in the tree and see the corresponding branch expression at the toolbar. Try to edit the expression to select a different branch.

The complete list of changes is after the break..  
<img alt="" src="intro2.gif">  
**New features:**

1.  Unicode: Able to read, write and display Unicode. Supported encodings are UTF8 and UTF16.
2.  Json! Use XML Marker to browse and edit Json files.
3.  Plain text. Use XML Marker as a simple editor with no syntax highlighting and no navigation.
4.  Non-collapsing: Editing in the text view will not clear your tree and table selection.
5.  Bookmarks: Set bookmarks in text, tree and table views. Use CTRL+F2 to set a new bookmark, and F2 to cycle.
6.  Branch selector: a text box to see and set the currently selected element using a simple syntax.
7.  Faster and requires less memory.
8.  More informative grid: Tags with attributes and a single text will now show the single text rather than the tag name.
9.  The grid can now edit tag names (works only on the first column)
10.  Grid editing checks the validity of the entered test.
11.  Better synchronization and better undo redo
12.  Bug fix: hangs when replacing s1 with s2 where s1 is a substring of s2.
13.  Scroll wheel on the tree view can be set to scroll rather than to change tree selection. look at the options/scroll wheel changes tree selection
14.  The selected row is highlighted in the grid.
15.  CTRL+End and CTRL+Home respectively goes to the beginning and the end of the document
16.  Line numbers and grid row numbers
17.  Lines longer than 2000 character are wrapped (nothing changes in the data itself)
18.  When the current document changes due to external program. XML marker shows a message box with a reload option.
19.  Bug fix: different scroll amount for the up and down scroll arrows.
20.  Reparse all command (F7)
21.  File change notifications

  
**Known issues in this version**

1.  Files are interpreted as Unicode text only. That means that you might get syntax error message for ASCII files that uses characters beyond 128. For example: ISO\-8859-1 – Fixed in version 2.2
2.  In some rare cases, when pasting into a cell in the grid, the content seems to not change. This is a visual bug – press enter to see the modified text.
3.  Unlike the XML parser, the Json parser does not allow the more than one root element in one file.
4.  Crash when typing in the tree view when the document is empty – fixed in version 2.1

## download

```meta
url: /download.htm
title: XML Marker Free XML Editor and Json Editor - download
description: A fast and easy source-level XML and Json Editor, XML Marker uses a combination of syntax-highlighting editor, tree view, and table views to help you get a better insight to your XML code
keywords: XML,XML Editor,shareware, download, software, XML Format,free, freeware.Json
section: /index.htm
wrap: textile
logo: /marker2_logo.png
logo_style: left:690px;top:55px;
```

**Current version**  
**XML Marker version 2.2**  

  

<table><tbody><tr><td>Download l</td><td><a href="https://symbolclick.com/xmlmarker_2_2_setup.exe">https://symbolclick.com/xmlmarker_2_2_setup.exe</a></td></tr><tr><td>Size</td><td>658,064 bytes</td></tr><tr><td>Md5</td><td>369D27E1808BE44845F3A1A436752158</td></tr><tr><td>Release date:</td><td>February 28, 2013</td></tr><tr><td>price</td><td>Free to try, $125 to buy.</td></tr><tr><td>New in this version</td><td>Bug fixes. <a href="xmlmarker2_1_check_update.htm">More</a></td></tr></tbody></table>

**Version 2.2 – zip file**  

  

<table><tbody><tr><td>Download link</td><td><a href="https://symbolclick.com/xmlmarker_2_2_setup.zip">https://symbolclick.com/xmlmarker_2_2_setup.zip</a></td></tr><tr><td>Size</td><td>629,563 bytes</td></tr><tr><td>Md5</td><td>411cc9fa79e291d5907a52300dedc1ba</td></tr></tbody></table>

**Past Versions**  
**XML Marker version 2.1**  

  

<table><tbody><tr><td>Download link</td><td><a href="https://symbolclick.com/xmlmarker_2_1_setup.exe">https://symbolclick.com/xmlmarker_2_1_setup.exe</a></td></tr><tr><td>Size</td><td>658,064 bytes</td></tr><tr><td>Md5</td><td>E90BF81A4C27461E713328745EAA0718</td></tr><tr><td>Release date:</td><td>February 8, 2012</td></tr><tr><td>price</td><td>Free to try, $125 to buy.</td></tr><tr><td>New in this version</td><td>Bug fixes. <a href="xmlmarker2_check_update.htm">More</a></td></tr></tbody></table>

**XML Marker version 2.0**  

  

<table><tbody><tr><td>download</td><td><a href="https://symbolclick.com/xmlmarker_2_0_setup.exe">https://symbolclick.com/xmlmarker_2_0_setup.exe</a></td></tr><tr><td>Size</td><td>648,749 Bytes</td></tr><tr><td>Md5</td><td>5EF3A99E6D2CE28765000F519092B2BE</td></tr><tr><td>Release Date</td><td>August 19,2011</td></tr><tr><td>price</td><td>Free to try, $125 to buy.</td></tr><tr><td>New in this version</td><td>Unicode ,Json editing ,Branch Selector, non-collapsing editing, bookmarks, better performance, bug fixes and <a href="xmlmarker2_whats_new.htm">more</a></td></tr></tbody></table>

**XML Marker version 1.1**  

  

<table><tbody><tr><td>download</td><td><a href="https://symbolclick.com/xmlmarker_1_1_setup.exe">https://symbolclick.com/xmlmarker_1_1_setup.exe</a></td></tr><tr><td>File name</td><td>xmlmarker_1_1_setup.exe</td></tr><tr><td>License Agreement</td><td><a href="https://symbolclick.com/xmlmarker_1_1_license.html">https://symbolclick.com/xmlmarker_1_1_license.html</a></td></tr><tr><td>Size</td><td>1,020,517 bytes</td></tr><tr><td>Md5</td><td>74A8577C619011EBBDAFD0580649F41D</td></tr><tr><td>Release date</td><td>November 4, 2004</td></tr><tr><td>Price</td><td>Free!</td></tr><tr><td>New in this version<br></td><td><ol><li>Can read more then one root <span class="caps">XML</span> tag – good for <span class="caps">XML</span> log files.</li><li>No need for administrator privileges to install.</li><li>Fixed memory leaks.</li><li>Free!</li></ol></td></tr><tr><td>Installation problems?</td><td>Verify that you have the complete downloaded file. Size should be exactly 1,020,517 bytes. Download again if needed.</td></tr></tbody></table>

**XML Marker version 1.1 zip file**  

  

<table><tbody><tr><td>download</td><td><a href="https://symbolclick.com/xmlmarker_1_1.zip">https://symbolclick.com/xmlmarker_1_1.zip</a></td></tr><tr><td>File name</td><td>xmlmarker_1_1.zip</td></tr><tr><td>License Agreement</td><td><a href="https://symbolclick.com/xmlmarker_1_1_license.html">https://symbolclick.com/xmlmarker_1_1_license.html</a></td></tr><tr><td>Size</td><td>821,412 bytes</td></tr><tr><td>Md5</td><td>C66C3154697D52535816E270BEABFFA9</td></tr><tr><td>Release date</td><td>November 4, 2004</td></tr><tr><td>Price</td><td>Free!</td></tr><tr><td>New in this version<br></td><td><ol><li>Can read more then one root <span class="caps">XML</span> tag – good for <span class="caps">XML</span> log files.</li><li>No need for administrator privileges to install.</li><li>Fixed memory leaks.</li><li>Free!</li></ol></td></tr></tbody></table>

**XML Marker version 1.0**  

  

<table><tbody><tr><td>Click to download</td><td>xmlmarker_1_setup.exe – no longer available</td></tr><tr><td>Size</td><td>1,119,145 bytes</td></tr><tr><td>Md5</td><td>53E39D5348628DC31F96F558ACF10F45</td></tr><tr><td>Release date:</td><td>May 9, 2003</td></tr></tbody></table>

## version 2.2 is now available!

```meta
url: /xmlmarker2_1_check_update.htm
title: SymbolClick - version 2.2 is now available!
wrap: textile
```

**February 28, 2013: Version 2.2**  
Maintenance version with the following changes:

1.  Able to read and write documents in code page encoding. The document encoding is auto detected and you can manually set it using options/character encoding.
2.  Go to line dialog: Ctrl+g
3.  Bug fix: indent function deletes comments on certain cases
4.  Stability bug fixes

(See complete change [log](xmlmarker2_whats_new.htm))

## Version 2.2 is now available!

```meta
url: /xmlmarker2_check_update.htm
title: SymbolClick - Version 2.2 is now available!
wrap: textile
```

(Version 2.2 is the latest version. See change [log](xmlmarker2_whats_new.htm))

**February 28, 2013: Version 2.2**  
Maintenance version with the following changes:

1.  Able to read and write documents in code page encoding. The document encoding is auto detected and you can manually set it using options/character encoding.
2.  Go to line dialog: Ctrl+g
3.  Bug fix: indent function deletes comments on certain cases
4.  Stability bug fixes

**February 8, 2012: Version 2.1**  
Maintenance version with the following bug fixes:

1.  Fixed: Crash when pasting large text.
2.  Fixed: Crash when typing in the tree pane.
3.  Fixed: Crash when loading XML files with deep nesting.
4.  Fixed: Permission denied message when entering license key
5.  Fixed: When sorting a grid column, numbers that starts with 9 are sorted as strings
6.  When sorting a grid column, empty cells will always show up last.
7.  Fixed duplicate error message after ‘end of file before file close’
8.  Fixed: Partially shown dialog box on certain windows themes.
9.  Fixed: Errors that labeled as warnings
10.  When opening a document that has a syntax error, the error mark will now always be visible.
11.  Fixed confusing behavior when hovering over the error mark

## License agreement

```meta
url: /xmlmarker2_license.htm
title: SymbolClick - License agreement
section: /buy.htm
wrap: textile
```

**Software License agreement and disclaimer of warranty**  
XML Marker 2.0 – August 2011  
XML Marker 2.1 – February 2012  
XML Marker 2.2 – February 2013  
This is an agreement between you, either an individual or a single entity (“You” or the “Customer”), and Symbol Click Software for the software product identified above (the “Software”). Unless you have a different license agreement signed by Symbol Click Software, your use of this software indicates your agreement to these terms and conditions. If you do not accept all of these terms and conditions, you must cease using the Software immediately.

**Copyright**  
You acknowledge that the Software, License Key and accompanying user documentation (“Documentation”) are copyrighted works owned by Symbol Click Software and that Customer has no rights in the foregoing except as expressly granted herein.

**Free 30-Day Evaluation use**  
This is not free software. Symbol Click Software hereby grants you a non-exclusive, non-transferable, limited license to use the Software free of charge for a period of thirty (30) days for evaluation purposes. Use of the Software beyond the thirty-day (30-day) trial period or for non-evaluation use requires a License Key as described below.

**Licensed use**  
Non-evaluation use of the software requires a license key which contains, among other, a “Licensed To” field and a “User Count” field. The license key may contain additional rights or restrictions. For example: update subscription, expiration date or any negotiated rights.

If you obtained a valid license key from Symbol Click Software or an authorized reseller, your name is the same as the Licensed To field, then you may install and use the software in the specified number of users.

Each user is either (but not both):

-   One to five computers used primarily by a single person.
-   A single computer used non-simultaneously by multiple people while physically present at the computer.

Each person so licensed must be the Customer, an employee of the Customer, an employee of a Customer’s subsidiary company, or a third party consultant retained by the Customer to perform information technology functions (each, a “Third Party”) to use the Software solely for Customer’s internal business operations and benefit, and for no other purpose whatsoever. Customer shall ensure that such Third Party complies with the terms of this License Agreement and will be responsible for any breach by such Third Party.

You shall be responsible for maintaining the License Key in a safe location and are specifically prohibited from distributing the License Key, intentionally or unintentionally, to any third party not authorized by this License Agreement. Upon loss or distribution of the License Key, Customer shall be required to pay a reinstatement fee at Symbol Click Software’s discretion.

**Valid license key**  
A license key is valid if the software, in an unmodified form, accepts as valid and displays as such in the about box and other places. You can further check the validity of the license by clicking the “view license key online” link on the about box.

**Distribution of the Software**  
Provided that you do not copy or distribute the License Key, and you include a copy of this License Agreement, you may (a) make copies of the Software; (b) give exact, unmodified copies of the Software to anyone; and © distribute the Software in its unmodified form via electronic means. You are specifically prohibited from charging any fees for any such copies or distributions.

**Term and Termination**  
You may continue to use the Software for as long as you comply with the terms and conditions of this License Agreement. Symbol Click Software may terminate this License Agreement immediately upon notice to you in the event that Symbol Click Software has reason to believe you have breached this License Agreement. Upon termination, you shall immediately cease all use of the Software, License Key and Documentation and shall not be entitled to a refund of any fees paid.

**Warranties**  
Symbol Click Software warrants and represents that:

-   It has all right, title and interest in the Software, the right to enter into and provide the license rights granted by this Agreement, and is not party to and will not enter into any agreement, covenant or encumbrance that conflicts with this Agreement;
-   The Software does not, to the best of Symbol Click Software knowledge, infringe upon or violate copyright, or trade secret or other proprietary right of any third party;
-   The advent of any date or year shall not adversely affect the performance of the Software;
-   The Software is not contaminated by harmful code (e.g., self-propagating program instructions commonly called viruses, worms or Trojans).

**General Disclaimer**  
Except for the limited warranties set forth herein, THE SOFTWARE AND DOCUMENTATION ARE PROVIDED “AS IS.” TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, SYMBOL CLICK SOFTWARE DISCLAIMS ALL WARRANTIES, EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO IMPLIED WARRANTIES OF MERCHANTABILITY, NON\-INFRINGEMENT AND FITNESS FOR A PARTICULAR PURPOSE. ANY LIABILITY OF SYMBOL CLICK SOFTWARE WILL BE LIMITED EXCLUSIVELY TO REFUND OF THE PURCHASE PRICE.

**Miscellaneous Provisions**  
The validity and interpretation of this Agreement shall be governed by the laws of the United States of America and the State of New York. Customer agrees that the state and federal courts located in the State of New York, New York County, shall be the appropriate site of venue for actions relating to this Agreement, and hereby consents to the exclusive jurisdiction and venue of such courts. If any provision of this Agreement is declared by a court of competent jurisdiction to be invalid, illegal or unenforceable, such provision or part thereof will be severed from the Agreement and the remaining provisions will remain in full force and effect.

**Limitations on Reverse Engineering, modification, decompilation, Disassembly.**  
You may not reverse engineer, modify, decompile, or disassemble the software, except and only to the extent that such activity is expressly permitted by applicable law notwithstanding this limitation.

## Software License agreement and disclaimer of warranty for XML Marker.

```meta
url: /xmlmarker_1_1_license.html
title: Software License agreement and disclaimer of warranty for XML Marker.
```

**Software License agreement and disclaimer of warranty**  
  
**XML Marker version 1.1, November 2004**  
IMPORTANT-READ CAREFULLY: This is an agreement between you, (either an individual or a single entity), and Yigal Irani (the author) for the software product identified above (hereinafter the "Software"). By installing or using the software, you agree to become bound by the terms of this agreement. If you do not agree to the terms of this Agreement, you are not authorized to use the software.  
  
This software protected by copyright laws and international copyright treaties, as well as other intellectual property laws and treaties. The software is licensed, not sold.  
  
IF YOU DO NOT AGREE TO THE TERMS OF THIS AGREEMENT, DO NOT USE THIS SOFTWARE. PROMPTLY REMOVE IT FROM YOUR COMPUTER.  
  
**Copyright.**  
The author retains the copyright, title and ownership of the software and the written materials regardless of the form or media in or on which the original and other copies may exist.  
  
**Grant of license**  
Subject to the terms and condition outlined below, the author, as Licensor, grants to you, the Licensee, a non-exclusive right to use of the software.  
  
  
**Freeware**  
This program is Freeware. You may use it for any purpose and also distribute it in any medium, provided that the program is not modified in any way  
  
  
**Termination.**  
The author may terminate the rights that you were granted if you fail to comply with the terms and conditions of this agreement. In such event, you must stop using the software and delete all the copies that you have.  
  
**Reservation of Rights.**  
The author reserves all the rights that are not expressly granted.  
  
**Transfers.**  
You may copy the installation program of the software provided it is copied without modification. All other copying is not permitted (for example, portions of the documentation or executable files).  
  
  
**Limitations on Reverse Engineering, modification, decompilation, Disassembly.**  
You may not reverse engineer, modify, decompile, or disassemble the software, except and only to the extent that such activity is expressly permitted by applicable law notwithstanding this limitation.  
  
**Disclaimer of warranty.**  
THIS SOFTWARE AND ACCOMPANYING DOCUMENTATION (INCLUDING INSTRUCTIONS FOR USE) ARE PROVIDED "AS IS" WITHOUT WARRANTY OF ANY KIND, FURTHER, THE AUTHOR DOES NOT WARRANT, GUARANTEE, OR MAKE ANY REPRESENTATIONS REGARDING THE USE, OR THE RESULTS OF USE, OF THE SOFTWARE OR DOCUMENTATION IN TERMS OF CORRECTNESS, ACCURACY, RELIABILITY, CURRENTNESS, OR OTHERWISE. THE ENTIRE RISK AS TO THE RESULTS AND PERFORMANCE OF THE SOFTWARE IS ASSUMED BY YOU. IF THE SOFTWARE OR WRITTEN MATERIALS ARE DEFECTIVE, YOU, AND NOT THE AUTHOR OR ITS DEALERS, DISTRIBUTORS, AGENTS, OR EMPLOYEES, ASSUME THE ENTIRE COST OF ALL NECESSARY SERVICING, REPAIR OR CORRECTION.  
  
THE AUTHOR DISCLAIMS ALL OTHER WARRANTIES, EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE, THAT IS MADE BY THE AUTHOR, ON THIS PRODUCT. NO ORAL OR WRITTEN INFORMATION OR ADVICE GIVEN BY THE AUTHOR, ITS DEALERS, DISTRIBUTORS, AGENTS OR EMPLOYEES SHALL CREATE A WARRANTY OR IN ANY WAY INCREASE THE SCOPE OF THIS WARRANTY AND YOU MAY NOT RELY ON ANY SUCH INFORMATION OR ADVICE. YOU MAY HAVE OTHER RIGHTS WHICH VARY FROM STATE TO STATE.  
  
NEITHER THE AUTHOR NOR ANYONE ELSE WHO HAS BEEN INVOLVED IN THE CREATION, PRODUCTION OR DELIVERY OF THIS PRODUCT SHALL BE LIABLE FOR ANY DIRECT, INDIRECT, CONSEQUENTIAL OR INCIDENTAL DAMAGES (INCLUDING DAMAGES FOR LOSS OF BUSINESS PROFITS, BUSINESS INTERRUPTION, LOSS OF BUSINESS INFORMATION, AND THE LIKE) ARISING OUT OF THE USE OR INABILITY TO USE SUCH PRODUCT EVEN IF THE AUTHOR HAS BEEN ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.  
  
Should any other warranties be found to exist, such warranties shall be limited in duration to ninety (90) days following the date of delivery to you. In no event will the author liability for any damages to you or any other person exceed the amount paid for the license to use the SOFTWARE.  
  
This License shall be governed by the laws of the State of New York.
