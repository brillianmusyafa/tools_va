<script>
(function () {
    const params = new URLSearchParams(location.search);
    const msg = params.get('msg') || 'Hello';
    alert(msg);
})();
</script>
