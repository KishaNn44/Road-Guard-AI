from pathlib import Path

from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer,
    Table,
    TableStyle,
    Image,
)

from reportlab.lib.styles import getSampleStyleSheet

from database.crud import get_predictions
from services.detector import RESULT_DIR



def get_problem_details(issue):

    issue = issue.lower()


    if "pothole" in issue:

        return {
            "statement":
            """
            AI detected a pothole on the road surface.
            Potholes are caused by pavement deterioration,
            water damage and repeated vehicle pressure.
            If ignored, potholes can expand and create
            safety risks for drivers and pedestrians.
            """,

            "impact":
            """
            Vehicle damage, reduced driving safety,
            and possible road accidents.
            """,

            "action":
            """
            Immediate filling and road surface repair
            is recommended.
            """
        }


    elif "crack" in issue:

        return {
            "statement":
            """
            AI detected cracks on the pavement surface.
            Road cracks indicate structural weakness
            and can allow water penetration which
            accelerates road damage.
            """,

            "impact":
            """
            Cracks may expand and lead to major
            pavement failure.
            """,

            "action":
            """
            Perform crack sealing and inspect
            surrounding pavement conditions.
            """
        }


    elif "water" in issue:

        return {
            "statement":
            """
            AI detected waterlogging on the road.
            Standing water affects pavement strength
            and creates unsafe road conditions.
            """,

            "impact":
            """
            Increased accident risk and reduced
            road lifespan.
            """,

            "action":
            """
            Improve drainage and remove accumulated
            water.
            """
        }


    else:

        return {

            "statement":
            """
            AI detected a road condition issue
            requiring maintenance inspection.
            """,

            "impact":
            """
            Possible reduction in road quality.
            """,

            "action":
            """
            Conduct manual inspection and repair.
            """
        }





def generate_pdf_report(db):


    file_path = "RoadGuard_AI_Weekly_Report.pdf"


    predictions = get_predictions(db)



    document = SimpleDocTemplate(
        file_path
    )


    styles = getSampleStyleSheet()


    content = []



    content.append(
        Paragraph(
            "RoadGuard AI - Weekly Road Condition Report",
            styles["Title"]
        )
    )


    content.append(
        Spacer(1,20)
    )



    total = len(predictions)


    potholes = sum(
        1 for p in predictions
        if "pothole" in p.issue.lower()
    )


    cracks = sum(
        1 for p in predictions
        if "crack" in p.issue.lower()
    )



    summary = [

        ["Metric","Value"],

        ["Total Images", total],

        ["Potholes", potholes],

        ["Road Cracks", cracks],

    ]



    table = Table(summary)


    table.setStyle(
        TableStyle(
            [
                (
                    "GRID",
                    (0,0),
                    (-1,-1),
                    1,
                    None
                )
            ]
        )
    )


    content.append(table)


    content.append(
        Spacer(1,30)
    )



    content.append(
        Paragraph(
            "AI Detection Details",
            styles["Heading2"]
        )
    )


    content.append(
        Spacer(1,20)
    )



    for index,prediction in enumerate(predictions,1):


        details = get_problem_details(
            prediction.issue
        )



        report_text = f"""

        <b>Detection #{index}</b><br/><br/>

        <b>Detected Problem:</b>
        {prediction.issue}<br/>

        <b>Confidence:</b>
        {prediction.confidence}%<br/>

        <b>Severity:</b>
        {prediction.severity}<br/>

        <b>Location:</b>
        {prediction.location}<br/><br/>


        <b>Problem Statement:</b><br/>
        {details['statement']}<br/><br/>


        <b>Impact:</b><br/>
        {details['impact']}<br/><br/>


        <b>Recommended Action:</b><br/>
        {details['action']}

        """



        content.append(
            Paragraph(
                report_text,
                styles["Normal"]
            )
        )



        image_path = RESULT_DIR / Path(prediction.image_url or "").name


        if image_path.is_file():

            img = Image(
                str(image_path),
                width=300,
                height=200
            )


            content.append(img)


        else:

            content.append(
                Paragraph(
                    "Detection image unavailable",
                    styles["Normal"]
                )
            )



        content.append(
            Spacer(1,30)
        )



    document.build(content)


    return file_path