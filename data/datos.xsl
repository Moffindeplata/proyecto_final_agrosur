<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="html" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/catalogo">
    <div>
      <div class="grid cards" id="tarjetas">
        <xsl:for-each select="producto">
          <article class="card" data-cat="{@categoria}">
            <span class="tag"><xsl:value-of select="@categoria"/></span>
            <h3><xsl:value-of select="nombre"/></h3>
            <p><xsl:value-of select="descripcion"/></p>
            <p class="precio">RD$ <xsl:value-of select="format-number(precio,'#,##0')"/> / <xsl:value-of select="unidad"/></p>
          </article>
        </xsl:for-each>
      </div>
      <div class="table-wrap">
        <table>
          <caption>Inventario de productos disponibles</caption>
          <thead>
            <tr>
              <th scope="col">ID</th><th scope="col">Producto</th><th scope="col">Categoría</th>
              <th scope="col">Precio (RD$)</th><th scope="col">Unidad</th><th scope="col">Stock</th>
            </tr>
          </thead>
          <tbody>
            <xsl:for-each select="producto">
              <xsl:sort select="nombre"/>
              <tr data-cat="{@categoria}">
                <th scope="row"><xsl:value-of select="@id"/></th>
                <td><xsl:value-of select="nombre"/></td>
                <td><xsl:value-of select="@categoria"/></td>
                <td><xsl:value-of select="format-number(precio,'#,##0')"/></td>
                <td><xsl:value-of select="unidad"/></td>
                <td><xsl:value-of select="stock"/></td>
              </tr>
            </xsl:for-each>
          </tbody>
        </table>
      </div>
    </div>
  </xsl:template>
</xsl:stylesheet>
