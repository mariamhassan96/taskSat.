
.root {
    --bg-color: #FFFCF8;
    --navy: #14203E;
    --btn-secondary: #F3EEE5;
    --text-muted: #555;
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'IBM Plex Sans', sans-serif;
    background-color: var(--bg-color);
    color: var(--navy);
    line-height: 1.6;
}


.navbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20px 5%;
    background: transparent;
}

.nav-links {
    display: flex;
    list-style: none;
    gap: 25px;
}

.nav-links a {
    text-decoration: none;
    color: var(--navy);
    font-size: 14px;
}

.nav-btns {
    display: flex;
    gap: 10px;
}

.btn-login {
    padding: 10px 20px;
    background: var(--btn-secondary);
    text-decoration: none;
    color: var(--navy);
    border-radius: 5px;
}

.btn-primary, .btn-primary-large {
    background: var(--navy);
    color: #fff;
    padding: 10px 20px;
    text-decoration: none;
    border-radius: 5px;
}


.hero {
    text-align: center;
    padding: 100px 5%;
}

.hero h1 {
    font-size: 66px;
    font-weight: 700;
    line-height: 1.2;
    margin-bottom: 20px;
}

.hero p {
    font-size: 18px;
    margin-bottom: 30px;
    color: var(--navy);
}

.btn-primary-large {
    padding: 15px 40px;
    font-size: 16px;
    display: inline-block;
}


.articles-container {
    padding: 50px 5%;
}

.section-divider {
    text-align: center;
    border-top: 1px solid #ddd;
    margin-bottom: 40px;
    position: relative;
}

.section-divider span {
    position: relative;
    top: -12px;
    background: var(--bg-color);
    padding: 0 15px;
    font-size: 14px;
    color: var(--text-muted);
}

.articles-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 20px;
}

.card img {
    width: 100%;
    height: auto;
    border-radius: 2px;
    margin-bottom: 15px;
}

.card h3 {
    font-size: 18px;
    margin-bottom: 10px;
}

.card .date {
    font-size: 12px;
    color: gray;
}


@media (max-width: 768px) {
    .nav-links {
        display: none;
    }

    .hero h1 {
        font-size: 36px;
    }

    .hero p br {
        display: none;
    }

    .navbar {
        flex-direction: column;
        gap: 15px;
    }
}


@media (max-width: 1024px) {
    .articles-grid {
        grid-template-columns: repeat(2, 1fr);
    }
}