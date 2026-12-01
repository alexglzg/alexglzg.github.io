---
layout: page
permalink: /publications/
title: publications
description:
nav: true
nav_order: 2
---

<!-- _pages/publications.md -->

<div class="publications">

  <p style="font-size: 0.9rem; font-style: italic; margin-top: -1rem; margin-bottom: 2rem;">
    * Equal contribution
  </p>

<h2>Preprints</h2>

{% bibliography --group_by none --query @*[journal~=arXiv] %}

<h2>Journal and Conference Papers</h2>

{% bibliography --query @*[journal!~arXiv] %}

</div>
